import {
  Injectable,
  NotFoundException,
  BadRequestException,
} from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';
import { CreateTransactionDto } from './dto/create-transaction.dto';
import { VerifyPaymentDto } from './dto/verify-payment.dto';
import { TransactionQueryDto } from './dto/transaction-query.dto';
import { PaymentStatus, NotificationType } from '@prisma/client';
import { ActivityService } from '../activity/activity.service';
import { NotificationService } from '../notification/notification.service';

@Injectable()
export class TransactionService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly activityService: ActivityService,
    private readonly notificationService: NotificationService,
  ) {}

  async findAll(query: TransactionQueryDto, userId: string, role: string) {
    const {
      page = 1,
      limit = 10,
      search,
      status,
      sort = 'createdAt',
      order = 'desc',
    } = query;
    const skip = (page - 1) * limit;

    const where: any = {};

    if (role !== 'ADMIN') {
      const student = await this.prisma.studentProfile.findUnique({
        where: { userId },
      });
      if (!student) {
        throw new BadRequestException('User is not a student');
      }
      where.studentId = student.id;
    }

    if (search) {
      where.OR = [
        { invoiceNumber: { contains: search, mode: 'insensitive' } },
        {
          student: {
            user: { name: { contains: search, mode: 'insensitive' } },
          },
        },
      ];
    }

    if (status) {
      where.status = status;
    }

    const [total, items] = await Promise.all([
      this.prisma.transaction.count({ where }),
      this.prisma.transaction.findMany({
        where,
        include: {
          student: {
            include: {
              user: {
                select: {
                  id: true,
                  name: true,
                  email: true,
                },
              },
            },
          },
          package: true,
        },
        orderBy: {
          [sort]: order,
        },
        skip,
        take: limit,
      }),
    ]);

    return {
      items,
      meta: {
        total,
        page,
        limit,
        totalPages: Math.ceil(total / limit),
      },
    };
  }

  async findOne(id: string, userId: string, role: string) {
    const transaction = await this.prisma.transaction.findUnique({
      where: { id },
      include: {
        student: {
          include: {
            user: {
              select: {
                id: true,
                name: true,
                email: true,
              },
            },
          },
        },
        package: true,
      },
    });

    if (!transaction) {
      throw new NotFoundException('Transaction not found');
    }

    if (role !== 'ADMIN') {
      const student = await this.prisma.studentProfile.findUnique({
        where: { userId },
      });
      if (!student || transaction.studentId !== student.id) {
        throw new NotFoundException('Transaction not found');
      }
    }

    return transaction;
  }

  async create(dto: CreateTransactionDto, userId: string) {
    const student = await this.prisma.studentProfile.findUnique({
      where: { userId },
    });
    if (!student) {
      throw new BadRequestException('User is not a student');
    }

    const pkg = await this.prisma.package.findFirst({
      where: { id: dto.packageId, deletedAt: null },
    });
    if (!pkg) {
      throw new NotFoundException('Package not found');
    }

    // Generate unique invoice number: INV-YYYYMMDD-XXXX
    const dateStr = new Date().toISOString().slice(0, 10).replace(/-/g, '');
    const randomStr = Math.floor(1000 + Math.random() * 9000).toString();
    const invoiceNumber = `INV-${dateStr}-${randomStr}`;

    const transaction = await this.prisma.transaction.create({
      data: {
        studentId: student.id,
        packageId: pkg.id,
        invoiceNumber,
        amount: pkg.price,
        status: PaymentStatus.PENDING,
      },
    });

    await this.activityService.log({
      userId,
      action: 'PURCHASE_REQUEST_CREATED',
      entity: 'Transaction',
      entityId: transaction.id,
    });

    return transaction;
  }

  async uploadProof(id: string, file: Express.Multer.File, userId: string) {
    const transaction = await this.findOne(id, userId, 'STUDENT');

    if (transaction.status !== PaymentStatus.PENDING) {
      throw new BadRequestException(
        'Cannot upload payment proof for this transaction status',
      );
    }

    const paymentProof = `/uploads/payment-proofs/${file.filename}`;

    const updated = await this.prisma.transaction.update({
      where: { id },
      data: {
        paymentProof,
        paidAt: new Date(),
      },
    });

    await this.activityService.log({
      userId,
      action: 'PAYMENT_PROOF_UPLOADED',
      entity: 'Transaction',
      entityId: id,
    });

    return updated;
  }

  async approve(id: string, dto: VerifyPaymentDto, adminUserId: string) {
    const transaction = await this.prisma.transaction.findUnique({
      where: { id },
      include: { student: true },
    });

    if (!transaction) {
      throw new NotFoundException('Transaction not found');
    }

    if (transaction.status !== PaymentStatus.PENDING) {
      throw new BadRequestException('Transaction is already processed');
    }

    // Update transaction status to APPROVED
    const updated = await this.prisma.transaction.update({
      where: { id },
      data: {
        status: PaymentStatus.APPROVED,
        approvedAt: new Date(),
        notes: dto.notes,
      },
    });

    // AUTOMATIC ENROLLMENT: Grant package access to student
    await this.prisma.studentProfile.update({
      where: { id: transaction.studentId },
      data: {
        packageId: transaction.packageId,
      },
    });

    await this.activityService.log({
      userId: adminUserId,
      action: 'TRANSACTION_APPROVED',
      entity: 'Transaction',
      entityId: id,
    });

    // Log for student too
    const studentUser = await this.prisma.user.findFirst({
      where: { studentProfile: { id: transaction.studentId } },
    });
    if (studentUser) {
      await this.activityService.log({
        userId: studentUser.id,
        action: 'PACKAGE_ACTIVATED',
        entity: 'Package',
        entityId: transaction.packageId,
      });

      // Send notification to student
      await this.notificationService.createNotification({
        userId: studentUser.id,
        title: 'Pembayaran Disetujui',
        message: `Pembayaran Anda untuk transaksi ${transaction.invoiceNumber} telah disetujui. Akses belajar Anda telah aktif!`,
        type: NotificationType.SUCCESS,
      });
    }

    return updated;
  }

  async reject(id: string, dto: VerifyPaymentDto, adminUserId: string) {
    const transaction = await this.prisma.transaction.findUnique({
      where: { id },
    });

    if (!transaction) {
      throw new NotFoundException('Transaction not found');
    }

    if (transaction.status !== PaymentStatus.PENDING) {
      throw new BadRequestException('Transaction is already processed');
    }

    const updated = await this.prisma.transaction.update({
      where: { id },
      data: {
        status: PaymentStatus.REJECTED,
        rejectedAt: new Date(),
        notes: dto.notes,
      },
    });

    await this.activityService.log({
      userId: adminUserId,
      action: 'TRANSACTION_REJECTED',
      entity: 'Transaction',
      entityId: id,
    });

    // Send notification to student
    const studentUser = await this.prisma.user.findFirst({
      where: { studentProfile: { id: transaction.studentId } },
    });
    if (studentUser) {
      await this.notificationService.createNotification({
        userId: studentUser.id,
        title: 'Pembayaran Ditolak',
        message: `Pembayaran Anda untuk transaksi ${transaction.invoiceNumber} ditolak. Catatan: ${dto.notes || '-'}`,
        type: NotificationType.ERROR,
      });
    }

    return updated;
  }
}

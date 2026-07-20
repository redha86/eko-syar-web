import {
  Injectable,
  NotFoundException,
  BadRequestException,
} from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';
import { NotificationQueryDto } from './dto/notification-query.dto';
import { CreateAnnouncementDto } from './dto/create-announcement.dto';
import { NotificationType, Role } from '@prisma/client';

@Injectable()
export class NotificationService {
  constructor(private readonly prisma: PrismaService) {}

  async createNotification(data: {
    userId: string;
    title: string;
    message: string;
    type: NotificationType;
  }) {
    const notification = await this.prisma.notification.create({
      data: {
        userId: data.userId,
        title: data.title,
        message: data.message,
        type: data.type,
        createdAt: new Date(),
      },
    });

    return notification;
  }

  async findAll(query: NotificationQueryDto, userId: string) {
    const { page = 1, limit = 10, search, isRead } = query;
    const skip = (page - 1) * limit;

    const where: any = {
      userId,
    };

    if (search) {
      where.OR = [
        { title: { contains: search, mode: 'insensitive' } },
        { message: { contains: search, mode: 'insensitive' } },
      ];
    }

    if (isRead !== undefined) {
      where.isRead = isRead;
    }

    const [total, items] = await Promise.all([
      this.prisma.notification.count({ where }),
      this.prisma.notification.findMany({
        where,
        orderBy: { createdAt: 'desc' },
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

  async findOne(id: string, userId: string) {
    const notification = await this.prisma.notification.findUnique({
      where: { id },
    });

    if (!notification || notification.userId !== userId) {
      throw new NotFoundException('Notification not found');
    }

    if (!notification.isRead) {
      await this.prisma.notification.update({
        where: { id },
        data: { isRead: true },
      });

      // Log audit
      await this.prisma.auditLog.create({
        data: {
          userId,
          action: 'NOTIFICATION_READ',
          entity: 'Notification',
          entityId: id,
        },
      });
    }

    return notification;
  }

  async markAsRead(id: string, userId: string) {
    await this.findOne(id, userId);
    return { message: 'Notification marked as read' };
  }

  async markAllAsRead(userId: string) {
    await this.prisma.notification.updateMany({
      where: { userId, isRead: false },
      data: { isRead: true },
    });

    return { message: 'All notifications marked as read' };
  }

  async remove(id: string, userId: string) {
    const notification = await this.prisma.notification.findUnique({
      where: { id },
    });

    if (!notification || notification.userId !== userId) {
      throw new NotFoundException('Notification not found');
    }

    await this.prisma.notification.delete({
      where: { id },
    });

    return { message: 'Notification deleted successfully' };
  }

  async getUnreadCount(userId: string) {
    const count = await this.prisma.notification.count({
      where: { userId, isRead: false },
    });
    return { unreadCount: count };
  }

  // Announcement Methods
  async createAnnouncement(dto: CreateAnnouncementDto, adminUserId: string) {
    const announcement = await this.prisma.announcement.create({
      data: {
        title: dto.title,
        description: dto.description,
        status: dto.status || 'PUBLISHED',
      },
    });

    // Log audit
    await this.prisma.auditLog.create({
      data: {
        userId: adminUserId,
        action: 'ANNOUNCEMENT_CREATED',
        entity: 'Announcement',
        entityId: announcement.id,
      },
    });

    // Automatically create a notification for every student!
    if (announcement.status === 'PUBLISHED') {
      const students = await this.prisma.user.findMany({
        where: { role: Role.STUDENT, deletedAt: null },
      });

      await this.prisma.notification.createMany({
        data: students.map((student) => ({
          userId: student.id,
          title: `Pengumuman Baru: ${announcement.title}`,
          message: announcement.description,
          type: NotificationType.INFO,
          createdAt: new Date(),
        })),
      });
    }

    return announcement;
  }

  async findAllAnnouncements() {
    return this.prisma.announcement.findMany({
      where: { status: 'PUBLISHED' },
      orderBy: { publishDate: 'desc' },
    });
  }
}

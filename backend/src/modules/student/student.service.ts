import {
  Injectable,
  NotFoundException,
  BadRequestException,
} from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';
import { CreateStudentDto } from './dto/create-student.dto';
import { UpdateStudentDto } from './dto/update-student.dto';
import { ChangePasswordDto } from './dto/change-password.dto';
import { StudentQueryDto } from './dto/student-query.dto';
import * as bcrypt from 'bcrypt';
import { Role, UserStatus } from '@prisma/client';
import * as XLSX from 'xlsx';
import PDFDocument from 'pdfkit';

@Injectable()
export class StudentService {
  constructor(private readonly prisma: PrismaService) {}

  async findAll(query: StudentQueryDto) {
    const {
      page = 1,
      limit = 10,
      search,
      semester,
      packageId,
      status,
      sort = 'createdAt',
      order = 'desc',
    } = query;
    const skip = (page - 1) * limit;

    const where: any = {
      role: Role.STUDENT,
      deletedAt: null,
    };

    if (search) {
      where.OR = [
        { name: { contains: search, mode: 'insensitive' } },
        { email: { contains: search, mode: 'insensitive' } },
        { studentProfile: { nim: { contains: search, mode: 'insensitive' } } },
      ];
    }

    if (status) {
      where.status = status;
    }

    const profileWhere: any = {};
    if (semester) {
      profileWhere.semester = semester;
    }
    if (packageId) {
      profileWhere.packageId = packageId;
    }

    if (Object.keys(profileWhere).length > 0) {
      where.studentProfile = {
        ...where.studentProfile,
        ...profileWhere,
      };
    }

    const [total, items] = await Promise.all([
      this.prisma.user.count({ where }),
      this.prisma.user.findMany({
        where,
        include: {
          studentProfile: {
            include: {
              package: true,
            },
          },
        },
        orderBy: {
          [sort]: order,
        },
        skip,
        take: limit,
      }),
    ]);

    const mappedItems = items.map((user) => {
      const userWithoutPassword = { ...user };
      delete (userWithoutPassword as any).password;
      return userWithoutPassword;
    });

    return {
      items: mappedItems,
      meta: {
        total,
        page,
        limit,
        totalPages: Math.ceil(total / limit),
      },
    };
  }

  async findOne(id: string) {
    const user = await this.prisma.user.findFirst({
      where: { id, role: Role.STUDENT, deletedAt: null },
      include: {
        studentProfile: {
          include: {
            package: true,
          },
        },
      },
    });

    if (!user) {
      throw new NotFoundException('Student not found');
    }

    const userWithoutPassword = { ...user };
    delete (userWithoutPassword as any).password;
    return userWithoutPassword;
  }

  async create(createStudentDto: CreateStudentDto, avatarPath?: string) {
    const existingEmail = await this.prisma.user.findUnique({
      where: { email: createStudentDto.email },
    });
    if (existingEmail) {
      throw new BadRequestException('Email already exists');
    }

    const existingNim = await this.prisma.studentProfile.findUnique({
      where: { nim: createStudentDto.nim },
    });
    if (existingNim) {
      throw new BadRequestException('NIM already exists');
    }

    const hashedPassword = await bcrypt.hash(createStudentDto.password, 10);

    const user = await this.prisma.user.create({
      data: {
        name: createStudentDto.name,
        email: createStudentDto.email,
        password: hashedPassword,
        phone: createStudentDto.phone,
        avatar: avatarPath,
        role: Role.STUDENT,
        status: UserStatus.ACTIVE,
        studentProfile: {
          create: {
            nim: createStudentDto.nim,
            semester: createStudentDto.semester,
            packageId: createStudentDto.packageId,
          },
        },
      },
      include: {
        studentProfile: true,
      },
    });

    const userWithoutPassword = { ...user };
    delete (userWithoutPassword as any).password;
    return userWithoutPassword;
  }
  async update(
    id: string,
    updateStudentDto: UpdateStudentDto,
    avatarPath?: string,
  ) {
    await this.findOne(id);

    const existingEmail = await this.prisma.user.findFirst({
      where: {
        email: updateStudentDto.email,
        NOT: { id },
      },
    });
    if (existingEmail) {
      throw new BadRequestException('Email already exists');
    }

    const updateData: any = {
      name: updateStudentDto.name,
      email: updateStudentDto.email,
      phone: updateStudentDto.phone,
    };

    if (avatarPath) {
      updateData.avatar = avatarPath;
    }

    if (updateStudentDto.status) {
      updateData.status = updateStudentDto.status;
    }

    const user = await this.prisma.user.update({
      where: { id },
      data: {
        ...updateData,
        studentProfile: {
          update: {
            semester: updateStudentDto.semester,
            packageId: updateStudentDto.packageId,
          },
        },
      },
      include: {
        studentProfile: true,
      },
    });

    const userWithoutPassword = { ...user };
    delete (userWithoutPassword as any).password;
    return userWithoutPassword;
  }
  async changePassword(id: string, changePasswordDto: ChangePasswordDto) {
    await this.findOne(id);

    if (changePasswordDto.password !== changePasswordDto.confirmPassword) {
      throw new BadRequestException('Passwords do not match');
    }

    const hashedPassword = await bcrypt.hash(changePasswordDto.password, 10);

    await this.prisma.user.update({
      where: { id },
      data: { password: hashedPassword },
    });

    return { message: 'Password updated successfully' };
  }

  async remove(id: string) {
    await this.findOne(id);

    await this.prisma.user.update({
      where: { id },
      data: { deletedAt: new Date() },
    });

    return { message: 'Student deleted successfully' };
  }

  async import(fileBuffer: Buffer) {
    const workbook = XLSX.read(fileBuffer, { type: 'buffer' });
    const sheetName = workbook.SheetNames[0];
    const sheet = workbook.Sheets[sheetName];
    const data: any[] = XLSX.utils.sheet_to_json(sheet);

    const defaultPassword = await bcrypt.hash('Student123!', 10);
    let importedCount = 0;

    for (const row of data) {
      const { name, nim, email, phone, semester, packageId } = row;
      if (!name || !nim || !email || !semester) {
        continue;
      }

      const existingUser = await this.prisma.user.findFirst({
        where: {
          OR: [{ email }, { studentProfile: { nim: String(nim) } }],
        },
      });

      if (existingUser) {
        continue;
      }

      await this.prisma.user.create({
        data: {
          name: String(name),
          email: String(email),
          password: defaultPassword,
          phone: phone ? String(phone) : null,
          role: Role.STUDENT,
          status: UserStatus.ACTIVE,
          studentProfile: {
            create: {
              nim: String(nim),
              semester: parseInt(semester, 10),
              packageId: packageId ? String(packageId) : null,
            },
          },
        },
      });

      importedCount++;
    }

    return { message: `Successfully imported ${importedCount} students` };
  }

  async export(format: 'xlsx' | 'csv' | 'pdf') {
    const students = await this.prisma.user.findMany({
      where: { role: Role.STUDENT, deletedAt: null },
      include: {
        studentProfile: {
          include: {
            package: true,
          },
        },
      },
    });

    if (format === 'xlsx' || format === 'csv') {
      const data = students.map((s) => ({
        ID: s.id,
        NIM: s.studentProfile?.nim || '',
        Nama: s.name,
        Email: s.email,
        Telepon: s.phone || '',
        Semester: s.studentProfile?.semester || '',
        Paket: s.studentProfile?.package?.name || 'Gratis',
        Status: s.status,
        'Tanggal Bergabung': s.createdAt.toISOString(),
      }));

      const worksheet = XLSX.utils.json_to_sheet(data);
      const workbook = XLSX.utils.book_new();
      XLSX.utils.book_append_sheet(workbook, worksheet, 'Students');

      const buffer = XLSX.write(workbook, {
        type: 'buffer',
        bookType: format === 'xlsx' ? 'xlsx' : 'csv',
      });

      return {
        buffer,
        mimeType:
          format === 'xlsx'
            ? 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'
            : 'text/csv',
      };
    } else {
      // PDF Export
      const doc = new PDFDocument();
      const buffers: any[] = [];

      doc.on('data', buffers.push.bind(buffers));

      doc
        .fontSize(18)
        .text('Daftar Mahasiswa LMS Ekonomi Syariah UISI', { align: 'center' });
      doc.moveDown();

      students.forEach((s, index) => {
        doc
          .fontSize(12)
          .text(`${index + 1}. ${s.name} (${s.studentProfile?.nim || ''})`);
        doc.fontSize(10).text(`   Email: ${s.email}`);
        doc.text(`   Semester: ${s.studentProfile?.semester || ''}`);
        doc.text(`   Paket: ${s.studentProfile?.package?.name || 'Gratis'}`);
        doc.text(`   Status: ${s.status}`);
        doc.moveDown();
      });

      doc.end();

      return new Promise<{ buffer: Buffer; mimeType: string }>((resolve) => {
        doc.on('end', () => {
          const pdfBuffer = Buffer.concat(buffers);
          resolve({ buffer: pdfBuffer, mimeType: 'application/pdf' });
        });
      });
    }
  }
}

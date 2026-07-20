import {
  Injectable,
  NotFoundException,
  BadRequestException,
} from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';
import { CertificateQueryDto } from './dto/certificate-query.dto';
import * as QRCode from 'qrcode';
import * as fs from 'fs';
import * as path from 'path';
import { JSDOM } from 'jsdom';
import { NotificationType } from '@prisma/client';
import { NotificationService } from '../notification/notification.service';
// eslint-disable-next-line @typescript-eslint/no-require-imports
const htmlToPdfmake = require('html-to-pdfmake');
// eslint-disable-next-line @typescript-eslint/no-require-imports
const PdfPrinter = require('pdfmake');

@Injectable()
export class CertificateService {
  private printer: any;

  constructor(
    private readonly prisma: PrismaService,
    private readonly notificationService: NotificationService,
  ) {
    // Use built-in PDF base fonts to avoid filesystem font dependencies.
    const fonts = {
      Helvetica: {
        normal: 'Helvetica',
        bold: 'Helvetica-Bold',
        italics: 'Helvetica-Oblique',
        bolditalics: 'Helvetica-BoldOblique',
      },
    };
    this.printer = new PdfPrinter(fonts);
  }

  async findAll(query: CertificateQueryDto, userId: string, role: string) {
    const {
      page = 1,
      limit = 10,
      search,
      sort = 'generatedAt',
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
        { certificateNumber: { contains: search, mode: 'insensitive' } },
        {
          student: {
            user: { name: { contains: search, mode: 'insensitive' } },
          },
        },
      ];
    }

    const [total, items] = await Promise.all([
      this.prisma.certificate.count({ where }),
      this.prisma.certificate.findMany({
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
          module: true,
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
    const cert = await this.prisma.certificate.findUnique({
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
        module: true,
      },
    });

    if (!cert) {
      throw new NotFoundException('Certificate not found');
    }

    if (role !== 'ADMIN') {
      const student = await this.prisma.studentProfile.findUnique({
        where: { userId },
      });
      if (!student || cert.studentId !== student.id) {
        throw new NotFoundException('Certificate not found');
      }
    }

    return cert;
  }

 async generate(studentId: string, moduleId: string) {
  console.log('========== GENERATE CERTIFICATE ==========');
  console.log('studentId :', studentId);
  console.log('moduleId  :', moduleId);

  try {
    //------------------------------------------
    // Student
    //------------------------------------------

    const student = await this.prisma.studentProfile.findUnique({
      where: {
        id: studentId,
      },
      include: {
        user: true,
      },
    });

    console.log('Student :', student);

    if (!student) {
      throw new NotFoundException('Student not found');
    }

    //------------------------------------------
    // Module
    //------------------------------------------

    const module = await this.prisma.module.findUnique({
      where: {
        id: moduleId,
      },
    });

    console.log('Module :', module);

    if (!module) {
      throw new NotFoundException('Module not found');
    }

    //------------------------------------------
    // Existing Certificate
    //------------------------------------------

    const existing = await this.prisma.certificate.findFirst({
      where: {
        studentId,
        moduleId,
      },
    });

    if (existing) {
      console.log('Certificate already exists');
      return existing;
    }

    //------------------------------------------
    // Certificate Number
    //------------------------------------------

    const certificateNumber =
      'CERT-' +
      Date.now() +
      '-' +
      Math.floor(Math.random() * 10000);

    //------------------------------------------
    // QR Code
    //------------------------------------------

    const verificationUrl =
      `http://localhost:3000/certificate/verify/${certificateNumber}`;

    const qrCodeDataUrl =
      await QRCode.toDataURL(verificationUrl);

    //------------------------------------------
    // HTML
    //------------------------------------------

    

    const docDefinition = {
  pageSize: 'A4',
  pageOrientation: 'landscape',

  content: [

    {
      text: 'SERTIFIKAT KELULUSAN',
      style: 'header'
    },

    {
      text: '\n'
    },

    {
      text: student.user.name,
      style: 'student'
    },

    {
      text: `NIM : ${student.nim}`,
      margin:[0,10,0,20]
    },

    {
      text: module.title,
      style:'module'
    },

    {
      text:`Nomor Sertifikat\n${certificateNumber}`,
      margin:[0,20,0,20]
    },

    {
      image: qrCodeDataUrl,
      width:100,
      alignment:'center'
    }

  ],

  styles:{

    header:{
      fontSize:30,
      bold:true,
      alignment:'center'
    },

    student:{
      fontSize:22,
      bold:true,
      alignment:'center'
    },

    module:{
      fontSize:18,
      italics:true,
      alignment:'center'
    }

  },

  defaultStyle:{
      font:'Helvetica'
  }

}

    const pdfDoc = this.printer.createPdfKitDocument(docDefinition);

    //------------------------------------------
    // Folder
    //------------------------------------------

    const uploadDir = path.join(
      process.cwd(),
      'uploads',
      'certificates',
    );

    console.log('Upload Folder :', uploadDir);

    if (!fs.existsSync(uploadDir)) {
      fs.mkdirSync(uploadDir, {
        recursive: true,
      });
    }

    const fileName = `${certificateNumber}.pdf`;

    const filePath = path.join(uploadDir, fileName);

    console.log('Saving PDF :', filePath);

    await new Promise<void>((resolve, reject) => {

      const stream = fs.createWriteStream(filePath);

      pdfDoc.pipe(stream);

      pdfDoc.end();

      stream.on('finish', () => resolve());

      stream.on('error', reject);

    });

    //------------------------------------------
    // Database
    //------------------------------------------

    const cert = await this.prisma.certificate.create({
      data: {
        studentId,
        moduleId,
        certificateNumber,
        fileUrl: `/uploads/certificates/${fileName}`,
      },
    });

    console.log('Certificate Created');

    //------------------------------------------
    // Audit
    //------------------------------------------

    try {

      await this.prisma.auditLog.create({
        data: {
          userId: student.userId,
          action: 'CERTIFICATE_GENERATED',
          entity: 'Certificate',
          entityId: cert.id,
        },
      });

    } catch (e) {
      console.log('Audit Failed');
      console.log(e);
    }

    //------------------------------------------
    // Notification
    //------------------------------------------

    try {

      await this.notificationService.createNotification({
        userId: student.userId,
        title: 'Sertifikat Diterbitkan',
        message:
          `Sertifikat modul ${module.title} berhasil diterbitkan.`,
        type: NotificationType.SUCCESS,
      });

    } catch (e) {
      console.log('Notification Failed');
      console.log(e);
    }

    console.log('SUCCESS');

    return cert;

  } catch (error) {

    console.error('========== ERROR ==========');
    console.error(error);

    throw error;
  }
}

  async verify(certificateNumber: string) {
    const cert = await this.prisma.certificate.findUnique({
      where: { certificateNumber },
      include: {
        student: {
          include: {
            user: {
              select: {
                name: true,
              },
            },
            package: true,
          },
        },
        module: true,
      },
    });

    if (!cert) {
      return {
        verificationStatus: 'INVALID',
        message: 'Sertifikat tidak ditemukan atau tidak valid',
      };
    }

    // Log audit
    await this.prisma.auditLog.create({
      data: {
        action: 'CERTIFICATE_VERIFIED',
        entity: 'Certificate',
        entityId: cert.id,
      },
    });

    return {
      verificationStatus: 'VALID',
      studentName: cert.student.user.name,
      moduleTitle: cert.module.title,
      packageName: cert.student.package?.name || 'Gratis',
      completionDate: cert.generatedAt,
      issueDate: cert.generatedAt,
      certificateStatus: 'ACTIVE',
    };
  }

  async download(id: string, userId: string, role: string) {
    const cert = await this.findOne(id, userId, role);

    const filePath = path.join(__dirname, '..', '..', '..', cert.fileUrl);
    if (!fs.existsSync(filePath)) {
      throw new NotFoundException('Certificate file not found on disk');
    }

    // Log audit
    await this.prisma.auditLog.create({
      data: {
        userId: role === 'ADMIN' ? null : userId,
        action: 'CERTIFICATE_DOWNLOADED',
        entity: 'Certificate',
        entityId: cert.id,
      },
    });

    return fs.readFileSync(filePath);
  }
}

import {
  Injectable,
  NotFoundException,
  BadRequestException,
} from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';
import { CreateCategoryDto } from './dto/create-category.dto';
import { CreateModuleDto } from './dto/create-module.dto';
import { ModuleQueryDto } from './dto/module-query.dto';
import { ModuleStatus } from '@prisma/client';

@Injectable()
export class ModuleService {
  constructor(private readonly prisma: PrismaService) {}

  // Category Methods
  async findAllCategories() {
    return this.prisma.moduleCategory.findMany({
      orderBy: { name: 'asc' },
    });
  }

  async createCategory(dto: CreateCategoryDto) {
    const existing = await this.prisma.moduleCategory.findUnique({
      where: { slug: dto.slug },
    });
    if (existing) {
      throw new BadRequestException('Category slug already exists');
    }
    return this.prisma.moduleCategory.create({ data: dto });
  }

  async updateCategory(id: string, dto: CreateCategoryDto) {
    const category = await this.prisma.moduleCategory.findUnique({
      where: { id },
    });
    if (!category) {
      throw new NotFoundException('Category not found');
    }
    const existing = await this.prisma.moduleCategory.findFirst({
      where: { slug: dto.slug, NOT: { id } },
    });
    if (existing) {
      throw new BadRequestException('Category slug already exists');
    }
    return this.prisma.moduleCategory.update({
      where: { id },
      data: dto,
    });
  }

  async removeCategory(id: string) {
    const category = await this.prisma.moduleCategory.findUnique({
      where: { id },
    });
    if (!category) {
      throw new NotFoundException('Category not found');
    }
    await this.prisma.moduleCategory.delete({ where: { id } });
    return { message: 'Category deleted successfully' };
  }

  // Module Methods
  async findAll(query: ModuleQueryDto) {
    const {
      page = 1,
      limit = 10,
      search,
      categoryId,
      status,
      sort = 'orderNumber',
      order = 'asc',
    } = query;
    const skip = (page - 1) * limit;

    const where: any = {
      deletedAt: null,
    };

    if (search) {
      where.OR = [
        { title: { contains: search, mode: 'insensitive' } },
        { description: { contains: search, mode: 'insensitive' } },
      ];
    }

    if (categoryId) {
      where.categoryId = categoryId;
    }

    if (status) {
      where.status = status;
    }

    const [total, items] = await Promise.all([
      this.prisma.module.count({ where }),
      this.prisma.module.findMany({
        where,
        include: {
          category: true,
          attachments: true,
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

  async findOne(id: string) {
    const module = await this.prisma.module.findFirst({
      where: { id, deletedAt: null },
      include: {
        category: true,
        attachments: true,
        quizzes: true,
      },
    });

    if (!module) {
      throw new NotFoundException('Module not found');
    }

    return module;
  }

  async create(dto: CreateModuleDto) {
    const existing = await this.prisma.module.findUnique({
      where: { slug: dto.slug },
    });
    if (existing) {
      throw new BadRequestException('Module slug already exists');
    }

    return this.prisma.module.create({
      data: {
        categoryId: dto.categoryId,
        title: dto.title,
        slug: dto.slug,
        description: dto.description,
        duration: dto.duration,
        orderNumber: dto.orderNumber || 1,
        status: ModuleStatus.DRAFT,
      },
    });
  }

  async update(id: string, dto: CreateModuleDto) {
    await this.findOne(id);

    const existing = await this.prisma.module.findFirst({
      where: { slug: dto.slug, NOT: { id } },
    });
    if (existing) {
      throw new BadRequestException('Module slug already exists');
    }

    return this.prisma.module.update({
      where: { id },
      data: {
        categoryId: dto.categoryId,
        title: dto.title,
        slug: dto.slug,
        description: dto.description,
        duration: dto.duration,
        orderNumber: dto.orderNumber,
      },
    });
  }

  async remove(id: string) {
    await this.findOne(id);

    await this.prisma.module.update({
      where: { id },
      data: { deletedAt: new Date() },
    });

    return { message: 'Module deleted successfully' };
  }

  async publish(id: string) {
    await this.findOne(id);

    return this.prisma.module.update({
      where: { id },
      data: { status: ModuleStatus.PUBLISHED },
    });
  }

  async archive(id: string) {
    await this.findOne(id);

    return this.prisma.module.update({
      where: { id },
      data: { status: ModuleStatus.ARCHIVED },
    });
  }

  async uploadPdf(id: string, file: Express.Multer.File) {
    await this.findOne(id);

    const pdfPath = `/uploads/pdf/${file.filename}`;

    await this.prisma.module.update({
      where: { id },
      data: { pdf: pdfPath },
    });

    await this.prisma.moduleAttachment.create({
      data: {
        moduleId: id,
        fileName: file.filename,
        originalName: file.originalname,
        mimeType: file.mimetype,
        fileSize: file.size,
        filePath: pdfPath,
      },
    });

    return { pdf: pdfPath };
  }

  async uploadThumbnail(id: string, file: Express.Multer.File) {
    await this.findOne(id);

    const thumbnailPath = `/uploads/thumbnails/${file.filename}`;

    return this.prisma.module.update({
      where: { id },
      data: { thumbnail: thumbnailPath },
    });
  }
}

import {
  Injectable,
  NotFoundException,
  BadRequestException,
} from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';
import { CreatePackageDto } from './dto/create-package.dto';
import { PackageQueryDto } from './dto/package-query.dto';

@Injectable()
export class PackageService {
  constructor(private readonly prisma: PrismaService) {}

  async findAll(query: PackageQueryDto) {
    const {
      page = 1,
      limit = 10,
      search,
      isActive,
      sort = 'createdAt',
      order = 'desc',
    } = query;
    const skip = (page - 1) * limit;

    const where: any = {
      deletedAt: null,
    };

    if (search) {
      where.OR = [
        { name: { contains: search, mode: 'insensitive' } },
        { description: { contains: search, mode: 'insensitive' } },
      ];
    }

    if (isActive !== undefined) {
      where.isActive = isActive;
    }

    const [total, items] = await Promise.all([
      this.prisma.package.count({ where }),
      this.prisma.package.findMany({
        where,
        include: {
          modules: {
            include: {
              module: true,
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
    const pkg = await this.prisma.package.findFirst({
      where: { id, deletedAt: null },
      include: {
        modules: {
          include: {
            module: true,
          },
        },
      },
    });

    if (!pkg) {
      throw new NotFoundException('Package not found');
    }

    return pkg;
  }

  async create(dto: CreatePackageDto) {
    const existing = await this.prisma.package.findUnique({
      where: { slug: dto.slug },
    });
    if (existing) {
      throw new BadRequestException('Package slug already exists');
    }

    const pkg = await this.prisma.package.create({
      data: {
        name: dto.name,
        slug: dto.slug,
        description: dto.description,
        price: dto.price,
        durationDays: dto.durationDays,
        isActive: dto.isActive !== undefined ? dto.isActive : true,
      },
    });

    if (dto.moduleIds && dto.moduleIds.length > 0) {
      await this.prisma.packageModule.createMany({
        data: dto.moduleIds.map((moduleId) => ({
          packageId: pkg.id,
          moduleId,
        })),
      });
    }

    return this.findOne(pkg.id);
  }

  async update(id: string, dto: CreatePackageDto) {
    await this.findOne(id);

    const existing = await this.prisma.package.findFirst({
      where: { slug: dto.slug, NOT: { id } },
    });
    if (existing) {
      throw new BadRequestException('Package slug already exists');
    }

    await this.prisma.package.update({
      where: { id },
      data: {
        name: dto.name,
        slug: dto.slug,
        description: dto.description,
        price: dto.price,
        durationDays: dto.durationDays,
        isActive: dto.isActive,
      },
    });

    if (dto.moduleIds) {
      // Sync modules: delete existing and recreate
      await this.prisma.packageModule.deleteMany({
        where: { packageId: id },
      });

      if (dto.moduleIds.length > 0) {
        await this.prisma.packageModule.createMany({
          data: dto.moduleIds.map((moduleId) => ({
            packageId: id,
            moduleId,
          })),
        });
      }
    }

    return this.findOne(id);
  }

  async remove(id: string) {
    await this.findOne(id);

    await this.prisma.package.update({
      where: { id },
      data: { deletedAt: new Date() },
    });

    return { message: 'Package deleted successfully' };
  }
}

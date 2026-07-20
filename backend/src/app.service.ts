import { Injectable } from '@nestjs/common';
import { PrismaService } from './prisma/prisma.service';

@Injectable()
export class AppService {
  constructor(private readonly prisma: PrismaService) {}

  async getHealth() {
    try {
      await this.prisma.$queryRaw`SELECT 1`;
      return {
        status: 'UP',
        database: 'UP',
      };
    } catch {
      return {
        status: 'DOWN',
        database: 'DOWN',
      };
    }
  }

  getVersion() {
    return {
      version: '1.0.0',
    };
  }
}

import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';
import { UpdatePaymentSettingDto } from './dto/update-payment-setting.dto';

@Injectable()
export class PaymentSettingsService {
  constructor(private readonly prisma: PrismaService) {}

  async getPaymentSettings() {
    return this.prisma.paymentSetting.findFirst({
      orderBy: { updatedAt: 'desc' },
    });
  }

  async updatePaymentSettings(dto: UpdatePaymentSettingDto) {
    const existing = await this.prisma.paymentSetting.findFirst({
      orderBy: { updatedAt: 'desc' },
    });

    if (!existing) {
      return this.prisma.paymentSetting.create({
        data: {
          bankName: dto.bankName,
          accountNumber: dto.accountNumber,
          accountHolder: dto.accountHolder,
        },
      });
    }

    return this.prisma.paymentSetting.update({
      where: { id: existing.id },
      data: {
        bankName: dto.bankName,
        accountNumber: dto.accountNumber,
        accountHolder: dto.accountHolder,
      },
    });
  }

  async uploadQrisImage(qrisImage: string) {
    const existing = await this.prisma.paymentSetting.findFirst({
      orderBy: { updatedAt: 'desc' },
    });

    if (!existing) {
      return this.prisma.paymentSetting.create({
        data: {
          bankName: '',
          accountNumber: '',
          accountHolder: '',
          qrisImage,
        },
      });
    }

    return this.prisma.paymentSetting.update({
      where: { id: existing.id },
      data: { qrisImage },
    });
  }
}

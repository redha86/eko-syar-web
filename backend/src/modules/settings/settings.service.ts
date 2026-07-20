import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';
import { UpdateSettingsDto } from './dto/update-settings.dto';

@Injectable()
export class SettingsService {
  constructor(private readonly prisma: PrismaService) {}

  async getSettings() {
    return this.prisma.setting.findMany();
  }

  async updateSettings(dto: UpdateSettingsDto) {
    const updates = [
      this.prisma.setting.upsert({
        where: { settingKey: 'APP_NAME' },
        update: { settingValue: dto.appName },
        create: { settingKey: 'APP_NAME', settingValue: dto.appName },
      }),
      this.prisma.setting.upsert({
        where: { settingKey: 'APP_VERSION' },
        update: { settingValue: dto.appVersion },
        create: { settingKey: 'APP_VERSION', settingValue: dto.appVersion },
      }),
    ];

    await Promise.all(updates);
    return this.getSettings();
  }
}

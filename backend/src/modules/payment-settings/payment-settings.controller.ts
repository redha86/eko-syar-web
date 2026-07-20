import {
  Body,
  Controller,
  Get,
  Post,
  Put,
  UploadedFile,
  UseGuards,
  UseInterceptors,
} from '@nestjs/common';
import {
  ApiBearerAuth,
  ApiConsumes,
  ApiOperation,
  ApiResponse,
  ApiTags,
} from '@nestjs/swagger';
import { JwtAuthGuard } from '../../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../../auth/guards/roles.guard';
import { Roles } from '../../auth/decorators/roles.decorator';
import { Role } from '@prisma/client';
import { PaymentSettingsService } from './payment-settings.service';
import { UpdatePaymentSettingDto } from './dto/update-payment-setting.dto';
import { FileInterceptor } from '@nestjs/platform-express';
import { diskStorage } from 'multer';
import { extname } from 'path';
import * as fs from 'fs';

@ApiTags('Payment Settings')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard, RolesGuard)
@Controller('payment-settings')
export class PaymentSettingsController {
  constructor(private readonly paymentSettingsService: PaymentSettingsService) {}

  @Get()
  @Roles(Role.ADMIN, Role.STUDENT)
  @ApiOperation({ summary: 'Get payment settings' })
  @ApiResponse({ status: 200, description: 'Payment settings retrieved successfully' })
  async getPaymentSettings() {
    return this.paymentSettingsService.getPaymentSettings();
  }

  @Put()
  @Roles(Role.ADMIN)
  @ApiOperation({ summary: 'Update payment settings' })
  @ApiResponse({ status: 200, description: 'Payment settings updated successfully' })
  async updatePaymentSettings(@Body() dto: UpdatePaymentSettingDto) {
    return this.paymentSettingsService.updatePaymentSettings(dto);
  }

  @Post('upload-qris')
  @Roles(Role.ADMIN)
  @UseInterceptors(
    FileInterceptor('file', {
      storage: diskStorage({
        destination: (req, file, cb) => {
          const destinationPath = './uploads/payment-settings';
          fs.mkdirSync(destinationPath, { recursive: true });
          cb(null, destinationPath);
        },
        filename: (req, file, cb) => {
          const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1e9);
          cb(null, `qris-${uniqueSuffix}${extname(file.originalname)}`);
        },
      }),
      fileFilter: (req, file, cb) => {
        if (!file.originalname.match(/\.(jpg|jpeg|png|webp)$/i)) {
          return cb(new Error('Only image files are allowed for QRIS!'), false);
        }
        cb(null, true);
      },
    }),
  )
  @ApiConsumes('multipart/form-data')
  @ApiOperation({ summary: 'Upload QRIS image for payment settings' })
  @ApiResponse({ status: 200, description: 'QRIS uploaded successfully' })
  async uploadQris(@UploadedFile() file: Express.Multer.File) {
    const qrisImage = `/uploads/payment-settings/${file.filename}`;
    return this.paymentSettingsService.uploadQrisImage(qrisImage);
  }
}

import { ApiProperty } from '@nestjs/swagger';
import { IsOptional, IsString } from 'class-validator';

export class VerifyPaymentDto {
  @ApiProperty({
    example: 'Bukti pembayaran valid dan sesuai',
    required: false,
  })
  @IsOptional()
  @IsString()
  notes?: string;
}

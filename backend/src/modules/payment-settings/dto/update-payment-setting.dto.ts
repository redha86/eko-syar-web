import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsString } from 'class-validator';

export class UpdatePaymentSettingDto {
  @ApiProperty({ example: 'Bank Syariah Indonesia' })
  @IsString()
  @IsNotEmpty()
  bankName!: string;

  @ApiProperty({ example: '1234567890' })
  @IsString()
  @IsNotEmpty()
  accountNumber!: string;

  @ApiProperty({ example: 'EKO SYAR LMS' })
  @IsString()
  @IsNotEmpty()
  accountHolder!: string;
}

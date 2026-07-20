import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsString } from 'class-validator';

export class UpdateSettingsDto {
  @ApiProperty({ example: 'LMS Ekonomi Syariah UISI' })
  @IsNotEmpty()
  @IsString()
  appName!: string;

  @ApiProperty({ example: '1.0.0' })
  @IsNotEmpty()
  @IsString()
  appVersion!: string;
}

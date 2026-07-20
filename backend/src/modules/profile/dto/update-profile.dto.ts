import { ApiProperty } from '@nestjs/swagger';
import { IsEmail, IsNotEmpty, IsOptional, IsString } from 'class-validator';

export class UpdateProfileDto {
  @ApiProperty({ example: 'Super Administrator' })
  @IsNotEmpty()
  @IsString()
  name!: string;

  @ApiProperty({ example: 'admin@uisi.ac.id' })
  @IsEmail()
  @IsNotEmpty()
  email!: string;

  @ApiProperty({ example: '081234567890', required: false })
  @IsOptional()
  @IsString()
  phone?: string;
}

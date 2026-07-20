import { ApiProperty } from '@nestjs/swagger';
import {
  IsEmail,
  IsEnum,
  IsNotEmpty,
  IsNumber,
  IsOptional,
  IsString,
} from 'class-validator';
import { Transform } from 'class-transformer';
import { UserStatus } from '@prisma/client';

export class UpdateStudentDto {
  @ApiProperty({ example: 'Redha' })
  @IsNotEmpty()
  @IsString()
  name!: string;

  @ApiProperty({ example: 'student1@uisi.ac.id' })
  @IsEmail()
  @IsNotEmpty()
  email!: string;

  @ApiProperty({ example: '081234567890', required: false })
  @IsOptional()
  @IsString()
  phone?: string;

  @ApiProperty({ example: 3 })
  @IsNotEmpty()
  @Transform(({ value }) => parseInt(value, 10))
  @IsNumber()
  semester!: number;

  @ApiProperty({ example: 'package-uuid', required: false })
  @IsOptional()
  @IsString()
  packageId?: string;

  @ApiProperty({ example: 'ACTIVE', enum: UserStatus, required: false })
  @IsOptional()
  @IsEnum(UserStatus)
  status?: UserStatus;
}

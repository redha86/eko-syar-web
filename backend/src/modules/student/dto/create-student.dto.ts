import { ApiProperty } from '@nestjs/swagger';
import {
  IsEmail,
  IsNotEmpty,
  IsNumber,
  IsOptional,
  IsString,
  MinLength,
} from 'class-validator';
import { Transform } from 'class-transformer';

export class CreateStudentDto {
  @ApiProperty({ example: 'Redha' })
  @IsNotEmpty()
  @IsString()
  name!: string;

  @ApiProperty({ example: '220401001' })
  @IsNotEmpty()
  @IsString()
  nim!: string;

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

  @ApiProperty({ example: 'Student123!' })
  @IsNotEmpty()
  @MinLength(6)
  password!: string;
}

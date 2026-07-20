import { ApiProperty } from '@nestjs/swagger';
import {
  IsNotEmpty,
  IsNumber,
  IsOptional,
  IsString,
  Min,
} from 'class-validator';
import { Transform } from 'class-transformer';

export class CreateQuizDto {
  @ApiProperty({ example: 'module-uuid' })
  @IsNotEmpty()
  @IsString()
  moduleId!: string;

  @ApiProperty({ example: 'Kuis Fiqih Muamalah' })
  @IsNotEmpty()
  @IsString()
  title!: string;

  @ApiProperty({ example: 'Deskripsi kuis fiqih muamalah', required: false })
  @IsOptional()
  @IsString()
  description?: string;

  @ApiProperty({ example: 30 })
  @IsNotEmpty()
  @Transform(({ value }) => parseInt(value, 10))
  @IsNumber()
  @Min(1)
  duration!: number;

  @ApiProperty({ example: 70 })
  @IsNotEmpty()
  @Transform(({ value }) => parseInt(value, 10))
  @IsNumber()
  @Min(0)
  passingScore!: number;

  @ApiProperty({ example: 3, required: false })
  @IsOptional()
  @Transform(({ value }) => parseInt(value, 10))
  @IsNumber()
  @Min(1)
  maxAttempt?: number;
}

import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsNumber, IsOptional, IsString } from 'class-validator';
import { Transform } from 'class-transformer';

export class CreateModuleDto {
  @ApiProperty({ example: 'category-uuid', required: false })
  @IsOptional()
  @IsString()
  categoryId?: string;

  @ApiProperty({ example: 'Pengenalan Ekonomi Syariah' })
  @IsNotEmpty()
  @IsString()
  title!: string;

  @ApiProperty({ example: 'pengenalan-ekonomi-syariah' })
  @IsNotEmpty()
  @IsString()
  slug!: string;

  @ApiProperty({ example: 'Deskripsi modul pengenalan ekonomi syariah' })
  @IsNotEmpty()
  @IsString()
  description!: string;

  @ApiProperty({ example: 60, required: false })
  @IsOptional()
  @Transform(({ value }) => parseInt(value, 10))
  @IsNumber()
  duration?: number;

  @ApiProperty({ example: 1, required: false })
  @IsOptional()
  @Transform(({ value }) => parseInt(value, 10))
  @IsNumber()
  orderNumber?: number;
}

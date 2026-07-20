import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsOptional, IsString } from 'class-validator';

export class CreateCategoryDto {
  @ApiProperty({ example: 'Fiqih Muamalah' })
  @IsNotEmpty()
  @IsString()
  name!: string;

  @ApiProperty({ example: 'fiqih-muamalah' })
  @IsNotEmpty()
  @IsString()
  slug!: string;

  @ApiProperty({ example: 'Kategori Fiqih Muamalah', required: false })
  @IsOptional()
  @IsString()
  description?: string;
}

import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsOptional, IsString } from 'class-validator';

export class CreateAnnouncementDto {
  @ApiProperty({ example: 'Pengumuman Ujian Akhir Semester' })
  @IsNotEmpty()
  @IsString()
  title!: string;

  @ApiProperty({
    example: 'Ujian Akhir Semester akan dilaksanakan pada tanggal...',
  })
  @IsNotEmpty()
  @IsString()
  description!: string;

  @ApiProperty({ example: 'PUBLISHED', required: false })
  @IsOptional()
  @IsString()
  status?: string;
}

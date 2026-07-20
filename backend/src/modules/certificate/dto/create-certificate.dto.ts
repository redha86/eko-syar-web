import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsString } from 'class-validator';

export class CreateCertificateDto {
  @ApiProperty({ example: 'student-uuid' })
  @IsNotEmpty()
  @IsString()
  studentId!: string;

  @ApiProperty({ example: 'module-uuid' })
  @IsNotEmpty()
  @IsString()
  moduleId!: string;
}

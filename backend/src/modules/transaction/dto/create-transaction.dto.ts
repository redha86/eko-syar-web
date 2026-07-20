import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsString } from 'class-validator';

export class CreateTransactionDto {
  @ApiProperty({ example: 'package-uuid' })
  @IsNotEmpty()
  @IsString()
  packageId!: string;
}

import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsString } from 'class-validator';

export class StartQuizDto {
  @ApiProperty({ example: 'quiz-uuid' })
  @IsNotEmpty()
  @IsString()
  quizId!: string;
}

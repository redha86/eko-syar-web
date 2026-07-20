import { ApiProperty } from '@nestjs/swagger';
import {
  IsArray,
  IsNotEmpty,
  IsOptional,
  IsString,
  ValidateNested,
} from 'class-validator';
import { Type } from 'class-transformer';

export class AnswerDto {
  @ApiProperty({ example: 'question-uuid' })
  @IsNotEmpty()
  @IsString()
  questionId!: string;

  @ApiProperty({ example: 'option-uuid', required: false })
  @IsOptional()
  @IsString()
  selectedOptionId?: string;

  @ApiProperty({ example: 'Essay answer text', required: false })
  @IsOptional()
  @IsString()
  essayAnswer?: string;
}

export class SubmitQuizDto {
  @ApiProperty({ example: 'attempt-uuid' })
  @IsNotEmpty()
  @IsString()
  attemptId!: string;

  @ApiProperty({ type: [AnswerDto] })
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => AnswerDto)
  answers!: AnswerDto[];
}

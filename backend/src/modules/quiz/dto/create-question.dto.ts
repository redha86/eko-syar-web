import { ApiProperty } from '@nestjs/swagger';
import {
  IsArray,
  IsBoolean,
  IsEnum,
  IsNotEmpty,
  IsNumber,
  IsOptional,
  IsString,
  Min,
  ValidateNested,
} from 'class-validator';
import { Type } from 'class-transformer';
import { QuestionType } from '@prisma/client';

export class CreateOptionDto {
  @ApiProperty({ example: 'A' })
  @IsNotEmpty()
  @IsString()
  optionLabel!: string;

  @ApiProperty({ example: 'Pilihan Jawaban A' })
  @IsNotEmpty()
  @IsString()
  optionText!: string;

  @ApiProperty({ example: false })
  @IsNotEmpty()
  @IsBoolean()
  isCorrect!: boolean;
}

export class CreateQuestionDto {
  @ApiProperty({ example: 'quiz-uuid' })
  @IsNotEmpty()
  @IsString()
  quizId!: string;

  @ApiProperty({ example: 'Apa yang dimaksud dengan Fiqih Muamalah?' })
  @IsNotEmpty()
  @IsString()
  question!: string;

  @ApiProperty({ enum: QuestionType, example: QuestionType.MULTIPLE_CHOICE })
  @IsNotEmpty()
  @IsEnum(QuestionType)
  type!: QuestionType;

  @ApiProperty({ example: 'Penjelasan jawaban...', required: false })
  @IsOptional()
  @IsString()
  explanation?: string;

  @ApiProperty({ example: 1 })
  @IsNotEmpty()
  @Type(() => Number)
  @IsNumber()
  @Min(1)
  orderNumber!: number;

  @ApiProperty({ example: 10 })
  @IsNotEmpty()
  @Type(() => Number)
  @IsNumber()
  @Min(1)
  score!: number;

  @ApiProperty({ type: [CreateOptionDto] })
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => CreateOptionDto)
  options!: CreateOptionDto[];
}

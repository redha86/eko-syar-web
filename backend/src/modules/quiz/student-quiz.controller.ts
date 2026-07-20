import {
  Controller,
  Post,
  Get,
  Body,
  Param,
  UseGuards,
  Req,
} from '@nestjs/common';
import {
  ApiTags,
  ApiOperation,
  ApiResponse,
  ApiBearerAuth,
} from '@nestjs/swagger';
import { StudentQuizService } from './student-quiz.service';
import { StartQuizDto } from './dto/start-quiz.dto';
import { SubmitQuizDto } from './dto/submit-quiz.dto';
import { JwtAuthGuard } from '../../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../../auth/guards/roles.guard';
import { Roles } from '../../auth/decorators/roles.decorator';
import { Role } from '@prisma/client';
import type { Request } from 'express';

@ApiTags('Student Quiz & Progress')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard, RolesGuard)
@Controller('student-quizzes')
export class StudentQuizController {
  constructor(private readonly studentQuizService: StudentQuizService) {}

  @Post('start')
  @Roles(Role.STUDENT)
  @ApiOperation({ summary: 'Start a quiz attempt' })
  @ApiResponse({
    status: 201,
    description: 'Quiz attempt started successfully',
  })
  async start(@Body() dto: StartQuizDto, @Req() req: Request) {
    const user = req.user as Record<string, any>;
    return this.studentQuizService.start(dto, user.id as string);
  }
  @Post('submit')
  @Roles(Role.STUDENT)
  @ApiOperation({ summary: 'Submit quiz answers' })
  @ApiResponse({
    status: 200,
    description: 'Quiz submitted and graded successfully',
  })
  async submit(@Body() dto: SubmitQuizDto, @Req() req: Request) {
    const user = req.user as Record<string, any>;
    return this.studentQuizService.submit(dto, user.id as string);
  }
  @Get('history')
  @Roles(Role.STUDENT)
  @ApiOperation({ summary: 'Get student quiz history' })
  @ApiResponse({
    status: 200,
    description: 'Quiz history retrieved successfully',
  })
  async history(@Req() req: Request) {
    const user = req.user as Record<string, any>;
    return this.studentQuizService.history(user.id as string);
  }

  @Get('result/:id')
  @Roles(Role.STUDENT, Role.ADMIN)
  @ApiOperation({ summary: 'Get detailed quiz attempt result' })
  @ApiResponse({
    status: 200,
    description: 'Quiz result retrieved successfully',
  })
  @ApiResponse({ status: 404, description: 'Quiz attempt not found' })
  async result(@Param('id') id: string) {
    return this.studentQuizService.result(id);
  }
}

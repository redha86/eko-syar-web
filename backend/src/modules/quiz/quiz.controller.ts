import {
  Controller,
  Get,
  Post,
  Put,
  Patch,
  Delete,
  Body,
  Param,
  Query,
  UseGuards,
} from '@nestjs/common';
import {
  ApiTags,
  ApiOperation,
  ApiResponse,
  ApiBearerAuth,
} from '@nestjs/swagger';
import { QuizService } from './quiz.service';
import { CreateQuizDto } from './dto/create-quiz.dto';
import { CreateQuestionDto } from './dto/create-question.dto';
import { QuizQueryDto } from './dto/quiz-query.dto';
import { JwtAuthGuard } from '../../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../../auth/guards/roles.guard';
import { Roles } from '../../auth/decorators/roles.decorator';
import { Role } from '@prisma/client';

@ApiTags('Quiz Management')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard, RolesGuard)
@Controller()
export class QuizController {
  constructor(private readonly quizService: QuizService) {}

  @Get('quizzes')
  @Roles(Role.ADMIN, Role.STUDENT)
  @ApiOperation({
    summary: 'Get all quizzes with pagination, filtering, and search',
  })
  @ApiResponse({ status: 200, description: 'Quizzes retrieved successfully' })
  async findAll(@Query() query: QuizQueryDto) {
    return this.quizService.findAll(query);
  }

  @Get('quizzes/:id')
  @Roles(Role.ADMIN, Role.STUDENT)
  @ApiOperation({ summary: 'Get quiz by ID' })
  @ApiResponse({ status: 200, description: 'Quiz retrieved successfully' })
  @ApiResponse({ status: 404, description: 'Quiz not found' })
  async findOne(@Param('id') id: string) {
    return this.quizService.findOne(id);
  }

  @Post('quizzes')
  @Roles(Role.ADMIN)
  @ApiOperation({ summary: 'Create a new quiz' })
  @ApiResponse({ status: 201, description: 'Quiz created successfully' })
  async create(@Body() dto: CreateQuizDto) {
    return this.quizService.create(dto);
  }

  @Put('quizzes/:id')
  @Roles(Role.ADMIN)
  @ApiOperation({ summary: 'Update quiz' })
  @ApiResponse({ status: 200, description: 'Quiz updated successfully' })
  async update(@Param('id') id: string, @Body() dto: CreateQuizDto) {
    return this.quizService.update(id, dto);
  }

  @Delete('quizzes/:id')
  @Roles(Role.ADMIN)
  @ApiOperation({ summary: 'Delete quiz' })
  @ApiResponse({ status: 200, description: 'Quiz deleted successfully' })
  async remove(@Param('id') id: string) {
    return this.quizService.remove(id);
  }

  @Patch('quizzes/:id/publish')
  @Roles(Role.ADMIN)
  @ApiOperation({ summary: 'Publish quiz' })
  @ApiResponse({ status: 200, description: 'Quiz published successfully' })
  async publish(@Param('id') id: string) {
    return this.quizService.publish(id);
  }

  @Patch('quizzes/:id/close')
  @Roles(Role.ADMIN)
  @ApiOperation({ summary: 'Close/Archive quiz' })
  @ApiResponse({ status: 200, description: 'Quiz closed successfully' })
  async archive(@Param('id') id: string) {
    return this.quizService.archive(id);
  }

  // Question Bank Endpoints
  @Post('questions')
  @Roles(Role.ADMIN)
  @ApiOperation({ summary: 'Create a new question in question bank' })
  @ApiResponse({ status: 201, description: 'Question created successfully' })
  async createQuestion(@Body() dto: CreateQuestionDto) {
    return this.quizService.createQuestion(dto);
  }

  @Put('questions/:id')
  @Roles(Role.ADMIN)
  @ApiOperation({ summary: 'Update question in question bank' })
  @ApiResponse({ status: 200, description: 'Question updated successfully' })
  async updateQuestion(
    @Param('id') id: string,
    @Body() dto: CreateQuestionDto,
  ) {
    return this.quizService.updateQuestion(id, dto);
  }

  @Delete('questions/:id')
  @Roles(Role.ADMIN)
  @ApiOperation({ summary: 'Delete question from question bank' })
  @ApiResponse({ status: 200, description: 'Question deleted successfully' })
  async removeQuestion(@Param('id') id: string) {
    return this.quizService.removeQuestion(id);
  }

  @Post('questions/reorder')
  @Roles(Role.ADMIN)
  @ApiOperation({ summary: 'Reorder questions in a quiz' })
  @ApiResponse({ status: 200, description: 'Questions reordered successfully' })
  async reorderQuestions(
    @Body('quizId') quizId: string,
    @Body('questionIds') questionIds: string[],
  ) {
    return this.quizService.reorderQuestions(quizId, questionIds);
  }
}

import {
  Injectable,
  NotFoundException,
  BadRequestException,
} from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';
import { CreateQuizDto } from './dto/create-quiz.dto';
import { CreateQuestionDto } from './dto/create-question.dto';
import { QuizQueryDto } from './dto/quiz-query.dto';
import { QuizStatus } from '@prisma/client';

@Injectable()
export class QuizService {
  constructor(private readonly prisma: PrismaService) {}

  async findAll(query: QuizQueryDto) {
    const {
      page = 1,
      limit = 10,
      search,
      moduleId,
      status,
      sort = 'createdAt',
      order = 'desc',
    } = query;
    const skip = (page - 1) * limit;

    const where: any = {};

    if (search) {
      where.OR = [
        { title: { contains: search, mode: 'insensitive' } },
        { description: { contains: search, mode: 'insensitive' } },
      ];
    }

    if (moduleId) {
      where.moduleId = moduleId;
    }

    if (status) {
      where.status = status;
    }

    const [total, items] = await Promise.all([
      this.prisma.quiz.count({ where }),
      this.prisma.quiz.findMany({
        where,
        include: {
          module: true,
          questions: {
            include: {
              options: true,
            },
          },
        },
        orderBy: {
          [sort]: order,
        },
        skip,
        take: limit,
      }),
    ]);

    return {
      items,
      meta: {
        total,
        page,
        limit,
        totalPages: Math.ceil(total / limit),
      },
    };
  }

  async findOne(id: string) {
    const quiz = await this.prisma.quiz.findFirst({
      where: { id },
      include: {
        module: true,
        questions: {
          include: {
            options: true,
          },
          orderBy: {
            orderNumber: 'asc',
          },
        },
      },
    });

    if (!quiz) {
      throw new NotFoundException('Quiz not found');
    }

    return quiz;
  }

  async create(dto: CreateQuizDto) {
    return this.prisma.quiz.create({
      data: {
        moduleId: dto.moduleId,
        title: dto.title,
        description: dto.description,
        duration: dto.duration,
        passingScore: dto.passingScore,
        maxAttempt: dto.maxAttempt || 3,
        status: QuizStatus.DRAFT,
      },
    });
  }

  async update(id: string, dto: CreateQuizDto) {
    await this.findOne(id);

    return this.prisma.quiz.update({
      where: { id },
      data: {
        moduleId: dto.moduleId,
        title: dto.title,
        description: dto.description,
        duration: dto.duration,
        passingScore: dto.passingScore,
        maxAttempt: dto.maxAttempt,
      },
    });
  }

  async remove(id: string) {
    await this.findOne(id);

    await this.prisma.quiz.delete({
      where: { id },
    });

    return { message: 'Quiz deleted successfully' };
  }

  async publish(id: string) {
    await this.findOne(id);

    return this.prisma.quiz.update({
      where: { id },
      data: { status: QuizStatus.PUBLISHED },
    });
  }

  async archive(id: string) {
    await this.findOne(id);

    return this.prisma.quiz.update({
      where: { id },
      data: { status: QuizStatus.CLOSED },
    });
  }

  // Question Bank Methods
  async createQuestion(dto: CreateQuestionDto) {
    await this.findOne(dto.quizId);

    if (dto.options.length < 4) {
      throw new BadRequestException(
        'Each question must have at least 4 options',
      );
    }

    const correctOptions = dto.options.filter((o) => o.isCorrect);
    if (correctOptions.length !== 1) {
      throw new BadRequestException(
        'Each question must have exactly 1 correct option',
      );
    }

    return this.prisma.question.create({
      data: {
        quizId: dto.quizId,
        question: dto.question,
        type: dto.type,
        explanation: dto.explanation,
        orderNumber: dto.orderNumber,
        score: dto.score,
        options: {
          createMany: {
            data: dto.options.map((o) => ({
              optionLabel: o.optionLabel,
              optionText: o.optionText,
              isCorrect: o.isCorrect,
            })),
          },
        },
      },
      include: {
        options: true,
      },
    });
  }

  async updateQuestion(id: string, dto: CreateQuestionDto) {
    const question = await this.prisma.question.findUnique({
      where: { id },
    });
    if (!question) {
      throw new NotFoundException('Question not found');
    }

    if (dto.options.length < 4) {
      throw new BadRequestException(
        'Each question must have at least 4 options',
      );
    }

    const correctOptions = dto.options.filter((o) => o.isCorrect);
    if (correctOptions.length !== 1) {
      throw new BadRequestException(
        'Each question must have exactly 1 correct option',
      );
    }

    // Delete existing options and recreate them
    await this.prisma.questionOption.deleteMany({
      where: { questionId: id },
    });

    return this.prisma.question.update({
      where: { id },
      data: {
        question: dto.question,
        type: dto.type,
        explanation: dto.explanation,
        orderNumber: dto.orderNumber,
        score: dto.score,
        options: {
          createMany: {
            data: dto.options.map((o) => ({
              optionLabel: o.optionLabel,
              optionText: o.optionText,
              isCorrect: o.isCorrect,
            })),
          },
        },
      },
      include: {
        options: true,
      },
    });
  }

  async removeQuestion(id: string) {
    const question = await this.prisma.question.findUnique({
      where: { id },
    });
    if (!question) {
      throw new NotFoundException('Question not found');
    }

    await this.prisma.question.delete({
      where: { id },
    });

    return { message: 'Question deleted successfully' };
  }

  async reorderQuestions(quizId: string, questionIds: string[]) {
    await this.findOne(quizId);

    for (let i = 0; i < questionIds.length; i++) {
      await this.prisma.question.update({
        where: { id: questionIds[i] },
        data: { orderNumber: i + 1 },
      });
    }

    return { message: 'Questions reordered successfully' };
  }
}

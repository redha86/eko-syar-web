import {
  Injectable,
  NotFoundException,
  BadRequestException,
} from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';
import { ActivityService } from '../activity/activity.service';
import { StartQuizDto } from './dto/start-quiz.dto';
import { SubmitQuizDto } from './dto/submit-quiz.dto';
import { QuizStatus } from '@prisma/client';

@Injectable()
export class StudentQuizService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly activityService: ActivityService,
  ) {}

  async start(dto: StartQuizDto, userId: string) {
    const student = await this.prisma.studentProfile.findUnique({
      where: { userId },
    });
    if (!student) {
      throw new BadRequestException('User is not a student');
    }

    const quiz = await this.prisma.quiz.findUnique({
      where: { id: dto.quizId },
      include: { questions: true },
    });
    if (!quiz) {
      throw new NotFoundException('Quiz not found');
    }

    if (quiz.status !== QuizStatus.PUBLISHED) {
      throw new BadRequestException('Quiz is not published');
    }

    // Check attempts limit
    const attemptsCount = await this.prisma.quizAttempt.count({
      where: {
        quizId: dto.quizId,
        studentId: student.id,
      },
    });

    if (attemptsCount >= quiz.maxAttempt) {
      throw new BadRequestException(
        `You have reached the maximum limit of ${quiz.maxAttempt} attempts for this quiz`,
      );
    }

    const attempt = await this.prisma.quizAttempt.create({
      data: {
        quizId: dto.quizId,
        studentId: student.id,
        startedAt: new Date(),
      },
    });

    await this.activityService.log({
      userId,
      action: 'QUIZ_STARTED',
      entity: 'Quiz',
      entityId: dto.quizId,
    });

    return attempt;
  }

  async submit(dto: SubmitQuizDto, userId: string) {
    const student = await this.prisma.studentProfile.findUnique({
      where: { userId },
    });
    if (!student) {
      throw new BadRequestException('User is not a student');
    }

    const attempt = await this.prisma.quizAttempt.findUnique({
      where: { id: dto.attemptId },
      include: {
        quiz: {
          include: {
            questions: {
              include: {
                options: true,
              },
            },
          },
        },
      },
    });

    if (!attempt) {
      throw new NotFoundException('Quiz attempt not found');
    }

    if (attempt.finishedAt) {
      throw new BadRequestException('Quiz attempt has already been submitted');
    }

    let correctAnswersCount = 0;
    const totalQuestions = attempt.quiz.questions.length;

    // Save student answers and calculate score
    for (const answerDto of dto.answers) {
      const question = attempt.quiz.questions.find(
        (q) => q.id === answerDto.questionId,
      );
      if (!question) {
        continue;
      }

      let isCorrect = false;
      let score = 0;

      if (answerDto.selectedOptionId) {
        const correctOption = question.options.find((o) => o.isCorrect);
        if (correctOption && correctOption.id === answerDto.selectedOptionId) {
          isCorrect = true;
          score = question.score;
          correctAnswersCount++;
        }
      }

      await this.prisma.studentAnswer.create({
        data: {
          attemptId: attempt.id,
          questionId: answerDto.questionId,
          selectedOptionId: answerDto.selectedOptionId,
          essayAnswer: answerDto.essayAnswer,
          isCorrect,
          score,
        },
      });
    }

    const finalScore =
      totalQuestions > 0
        ? Math.round((correctAnswersCount / totalQuestions) * 100)
        : 0;
    const passed = finalScore >= attempt.quiz.passingScore;

    const updatedAttempt = await this.prisma.quizAttempt.update({
      where: { id: attempt.id },
      data: {
        finishedAt: new Date(),
        score: finalScore,
        passed,
      },
    });

    await this.activityService.log({
      userId,
      action: 'QUIZ_SUBMITTED',
      entity: 'Quiz',
      entityId: attempt.quizId,
    });

    // Recalculate student overall progress percentage
    await this.recalculateStudentProgress(student.id);

    return updatedAttempt;
  }

  async history(userId: string) {
    const student = await this.prisma.studentProfile.findUnique({
      where: { userId },
    });
    if (!student) {
      throw new BadRequestException('User is not a student');
    }

    return this.prisma.quizAttempt.findMany({
      where: { studentId: student.id },
      include: {
        quiz: {
          include: {
            module: true,
          },
        },
      },
      orderBy: { createdAt: 'desc' },
    });
  }

  async result(id: string) {
    const attempt = await this.prisma.quizAttempt.findUnique({
      where: { id },
      include: {
        quiz: {
          include: {
            module: true,
          },
        },
        answers: {
          include: {
            question: {
              include: {
                options: true,
              },
            },
          },
        },
      },
    });

    if (!attempt) {
      throw new NotFoundException('Quiz attempt not found');
    }

    return attempt;
  }

  private async recalculateStudentProgress(studentId: string) {
    // Calculate progress based on passed quizzes
    const totalQuizzes = await this.prisma.quiz.count({
      where: { status: QuizStatus.PUBLISHED },
    });

    if (totalQuizzes === 0) {
      return;
    }

    const passedAttempts = await this.prisma.quizAttempt.findMany({
      where: {
        studentId,
        passed: true,
      },
      distinct: ['quizId'],
    });

    const passedQuizzesCount = passedAttempts.length;
    const progressPercentage = Math.round(
      (passedQuizzesCount / totalQuizzes) * 100,
    );

    await this.prisma.studentProfile.update({
      where: { id: studentId },
      data: { progress: progressPercentage },
    });
  }
}

import { Module } from '@nestjs/common';
import { StudentQuizService } from './student-quiz.service';
import { StudentQuizController } from './student-quiz.controller';
import { QuizService } from './quiz.service';
import { QuizController } from './quiz.controller';
import { PrismaModule } from '../../prisma/prisma.module';

@Module({
  imports: [PrismaModule],
  controllers: [StudentQuizController, QuizController],
  providers: [StudentQuizService, QuizService],
  exports: [StudentQuizService, QuizService],
})
export class StudentQuizModule {}

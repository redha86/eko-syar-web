import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { PrismaModule } from './prisma/prisma.module';
import { LoggerModule } from './logger/logger.module';
import { AuthModule } from './auth/auth.module';
import { StudentModule } from './modules/student/student.module';
import { ModuleModule } from './modules/module/module.module';
import { StudentQuizModule } from './modules/quiz/student-quiz.module';
import { ActivityModule } from './modules/activity/activity.module';
import { PackageModule } from './modules/package/package.module';
import { TransactionModule } from './modules/transaction/transaction.module';
import { CertificateModule } from './modules/certificate/certificate.module';
import { NotificationModule } from './modules/notification/notification.module';
import { DashboardModule } from './modules/dashboard/dashboard.module';
import { ProfileModule } from './modules/profile/profile.module';
import { SettingsModule } from './modules/settings/settings.module';
import { PaymentSettingsModule } from './modules/payment-settings/payment-settings.module';
import { LeaderboardModule } from './modules/leaderboard/leaderboard.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
    }),
    PrismaModule,
    LoggerModule,
    AuthModule,
    StudentModule,
    ModuleModule,
    StudentQuizModule,
    ActivityModule,
    PackageModule,
    TransactionModule,
    CertificateModule,
    NotificationModule,
    DashboardModule,
    ProfileModule,
    SettingsModule,
    PaymentSettingsModule,
    LeaderboardModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}

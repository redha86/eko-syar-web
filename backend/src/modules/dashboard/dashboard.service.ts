import { Injectable, BadRequestException } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';
import { Role, PaymentStatus, QuizStatus } from '@prisma/client';

@Injectable()
export class DashboardService {
  constructor(private readonly prisma: PrismaService) {}

  async getAdminDashboard() {
    const [
      totalStudents,
      totalPackages,
      totalModules,
      totalQuizzes,
      totalTransactions,
      pendingTransactions,
      approvedTransactions,
      rejectedTransactions,
      certificatesGenerated,
      latestTransactions,
      latestStudents,
      latestActivities,
    ] = await Promise.all([
      this.prisma.user.count({
        where: { role: Role.STUDENT, deletedAt: null },
      }),
      this.prisma.package.count({ where: { deletedAt: null } }),
      this.prisma.module.count({ where: { deletedAt: null } }),
      this.prisma.quiz.count(),
      this.prisma.transaction.count(),
      this.prisma.transaction.count({
        where: { status: PaymentStatus.PENDING },
      }),
      this.prisma.transaction.count({
        where: { status: PaymentStatus.APPROVED },
      }),
      this.prisma.transaction.count({
        where: { status: PaymentStatus.REJECTED },
      }),
      this.prisma.certificate.count(),
      this.prisma.transaction.findMany({
        take: 5,
        orderBy: { createdAt: 'desc' },
        include: {
          student: {
            include: {
              user: {
                select: { name: true, email: true },
              },
            },
          },
          package: true,
        },
      }),
      this.prisma.user.findMany({
        where: { role: Role.STUDENT, deletedAt: null },
        take: 5,
        orderBy: { createdAt: 'desc' },
        include: { studentProfile: true },
      }),
      this.prisma.activityLog.findMany({
        take: 5,
        orderBy: { createdAt: 'desc' },
        include: {
          user: {
            select: { name: true, email: true },
          },
        },
      }),
    ]);

    // Calculate total revenue from approved transactions
    const approvedTxList = await this.prisma.transaction.findMany({
      where: { status: PaymentStatus.APPROVED },
      select: { amount: true },
    });
    const totalRevenue = approvedTxList.reduce(
      (sum, tx) => sum + Number(tx.amount),
      0,
    );

    return {
      stats: {
        totalStudents,
        totalPackages,
        totalModules,
        totalQuizzes,
        totalTransactions,
        pendingTransactions,
        approvedTransactions,
        rejectedTransactions,
        certificatesGenerated,
        totalRevenue,
      },
      latestTransactions,
      latestStudents,
      latestActivities,
    };
  }

  async getStudentDashboard(userId: string) {
    const student = await this.prisma.studentProfile.findUnique({
      where: { userId },
      include: {
        package: true,
      },
    });
    if (!student) {
      throw new BadRequestException('User is not a student');
    }

    const [
      completedQuizzesCount,
      passedQuizzesCount,
      totalModules,
      totalQuizzes,
      latestNotifications,
      latestCertificates,
      recentTransactions,
      activityTimeline,
    ] = await Promise.all([
      this.prisma.quizAttempt.count({
        where: { studentId: student.id, finishedAt: { not: null } },
      }),
      this.prisma.quizAttempt.count({
        where: { studentId: student.id, passed: true },
      }),
      this.prisma.module.count({ where: { deletedAt: null } }),
      this.prisma.quiz.count(),
      this.prisma.notification.findMany({
        where: { userId },
        take: 5,
        orderBy: { createdAt: 'desc' },
      }),
      this.prisma.certificate.findMany({
        where: { studentId: student.id },
        take: 5,
        orderBy: { generatedAt: 'desc' },
        include: { module: true },
      }),
      this.prisma.transaction.findMany({
        where: { studentId: student.id },
        take: 5,
        orderBy: { createdAt: 'desc' },
        include: { package: true },
      }),
      this.prisma.activityLog.findMany({
        where: { userId },
        take: 5,
        orderBy: { createdAt: 'desc' },
      }),
    ]);

    return {
      profile: {
        nim: student.nim,
        semester: student.semester,
        progress: student.progress,
        packageName: student.package?.name || 'Gratis',
      },
      stats: {
        completedQuizzesCount,
        passedQuizzesCount,
        completionPercentage: student.progress,
        totalModules,
        totalQuizzes,
      },
      latestNotifications,
      latestCertificates,
      recentTransactions,
      activityTimeline,
    };
  }

  async getAnalytics() {
    // Monthly Student Registrations (last 6 months)
    const students = await this.prisma.user.findMany({
      where: { role: Role.STUDENT, deletedAt: null },
      select: { createdAt: true },
    });

    const monthlyRegistrations = this.groupByMonth(students, 'createdAt');

    // Monthly Purchases (last 6 months)
    const purchases = await this.prisma.transaction.findMany({
      where: { status: PaymentStatus.APPROVED },
      select: { createdAt: true, amount: true },
    });

    const monthlyPurchases = this.groupByMonth(
      purchases,
      'createdAt',
      'amount',
    );

    // Package Popularity
    const packages = await this.prisma.package.findMany({
      where: { deletedAt: null },
      include: {
        _count: {
          select: { students: true },
        },
      },
    });

    const packagePopularity = packages.map((p) => ({
      name: p.name,
      studentsCount: p._count.students,
    }));

    return {
      monthlyRegistrations,
      monthlyPurchases,
      packagePopularity,
    };
  }

  private groupByMonth(items: any[], dateField: string, sumField?: string) {
    const groups: Record<string, number> = {};
    const now = new Date();

    for (let i = 5; i >= 0; i--) {
      const d = new Date(now.getFullYear(), now.getMonth() - i, 1);
      const monthKey = d.toLocaleString('default', {
        month: 'short',
        year: 'numeric',
      });
      groups[monthKey] = 0;
    }

    items.forEach((item) => {
      const date = new Date(item[dateField]);
      const monthKey = date.toLocaleString('default', {
        month: 'short',
        year: 'numeric',
      });
      if (groups[monthKey] !== undefined) {
        if (sumField) {
          groups[monthKey] += Number(item[sumField]);
        } else {
          groups[monthKey] += 1;
        }
      }
    });

    return Object.keys(groups).map((key) => ({
      month: key,
      value: groups[key],
    }));
  }
}

import { Controller, Get, UseGuards, Req } from '@nestjs/common';
import {
  ApiTags,
  ApiOperation,
  ApiResponse,
  ApiBearerAuth,
} from '@nestjs/swagger';
import { DashboardService } from './dashboard.service';
import { JwtAuthGuard } from '../../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../../auth/guards/roles.guard';
import { Roles } from '../../auth/decorators/roles.decorator';
import { Role } from '@prisma/client';

@ApiTags('Dashboard & Analytics')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard, RolesGuard)
@Controller('dashboard')
export class DashboardController {
  constructor(private readonly dashboardService: DashboardService) {}

  @Get('admin')
  @Roles(Role.ADMIN)
  @ApiOperation({
    summary: 'Get real-time admin dashboard statistics and latest activities',
  })
  @ApiResponse({
    status: 200,
    description: 'Admin dashboard data retrieved successfully',
  })
  async getAdminDashboard() {
    return this.dashboardService.getAdminDashboard();
  }

  @Get('student')
  @Roles(Role.STUDENT)
  @ApiOperation({
    summary: 'Get student dashboard learning progress and timeline',
  })
  @ApiResponse({
    status: 200,
    description: 'Student dashboard data retrieved successfully',
  })
  async getStudentDashboard(@Req() req: any) {
    return this.dashboardService.getStudentDashboard(req.user.id);
  }

  @Get('analytics')
  @Roles(Role.ADMIN)
  @ApiOperation({
    summary:
      'Get monthly registrations, purchases, and package popularity analytics',
  })
  @ApiResponse({
    status: 200,
    description: 'Analytics data retrieved successfully',
  })
  async getAnalytics() {
    return this.dashboardService.getAnalytics();
  }
}

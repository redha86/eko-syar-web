import { Controller, Get, Param, Query, UseGuards, Req } from '@nestjs/common';
import {
  ApiTags,
  ApiOperation,
  ApiResponse,
  ApiBearerAuth,
  ApiQuery,
} from '@nestjs/swagger';
import { ActivityService } from './activity.service';
import { JwtAuthGuard } from '../../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../../auth/guards/roles.guard';
import { Roles } from '../../auth/decorators/roles.decorator';
import { Role } from '@prisma/client';

@ApiTags('Activity Logs')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard, RolesGuard)
@Controller('activity-logs')
export class ActivityController {
  constructor(private readonly activityService: ActivityService) {}

  @Get()
  @Roles(Role.ADMIN, Role.STUDENT)
  @ApiOperation({ summary: 'Get activity logs with pagination' })
  @ApiQuery({ name: 'page', required: false, example: 1 })
  @ApiQuery({ name: 'limit', required: false, example: 10 })
  @ApiResponse({
    status: 200,
    description: 'Activity logs retrieved successfully',
  })
  async findAll(
    @Req() req: any,
    @Query('page') page?: number,
    @Query('limit') limit?: number,
  ) {
    const p = page ? parseInt(page as any, 10) : 1;
    const l = limit ? parseInt(limit as any, 10) : 10;
    return this.activityService.findAll(req.user.id, req.user.role, p, l);
  }

  @Get(':id')
  @Roles(Role.ADMIN, Role.STUDENT)
  @ApiOperation({ summary: 'Get activity log by ID' })
  @ApiResponse({
    status: 200,
    description: 'Activity log retrieved successfully',
  })
  @ApiResponse({ status: 404, description: 'Activity log not found' })
  async findOne(@Param('id') id: string, @Req() req: any) {
    return this.activityService.findOne(id, req.user.id, req.user.role);
  }
}

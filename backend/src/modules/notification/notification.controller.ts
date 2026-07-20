import {
  Controller,
  Get,
  Post,
  Patch,
  Delete,
  Body,
  Param,
  Query,
  UseGuards,
  Req,
} from '@nestjs/common';
import {
  ApiTags,
  ApiOperation,
  ApiResponse,
  ApiBearerAuth,
} from '@nestjs/swagger';
import { NotificationService } from './notification.service';
import { NotificationQueryDto } from './dto/notification-query.dto';
import { CreateAnnouncementDto } from './dto/create-announcement.dto';
import { JwtAuthGuard } from '../../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../../auth/guards/roles.guard';
import { Roles } from '../../auth/decorators/roles.decorator';
import { Role } from '@prisma/client';

@ApiTags('Notification & Announcement Management')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard, RolesGuard)
@Controller()
export class NotificationController {
  constructor(private readonly notificationService: NotificationService) {}

  @Get('notifications')
  @Roles(Role.ADMIN, Role.STUDENT)
  @ApiOperation({ summary: 'Get all notifications for logged in user' })
  @ApiResponse({
    status: 200,
    description: 'Notifications retrieved successfully',
  })
  async findAll(@Query() query: NotificationQueryDto, @Req() req: any) {
    return this.notificationService.findAll(query, req.user.id);
  }

  @Get('notifications/unread-count')
  @Roles(Role.ADMIN, Role.STUDENT)
  @ApiOperation({ summary: 'Get unread notifications count' })
  @ApiResponse({
    status: 200,
    description: 'Unread count retrieved successfully',
  })
  async getUnreadCount(@Req() req: any) {
    return this.notificationService.getUnreadCount(req.user.id);
  }

  @Get('notifications/:id')
  @Roles(Role.ADMIN, Role.STUDENT)
  @ApiOperation({ summary: 'Get notification by ID (Marks as read)' })
  @ApiResponse({
    status: 200,
    description: 'Notification retrieved successfully',
  })
  @ApiResponse({ status: 404, description: 'Notification not found' })
  async findOne(@Param('id') id: string, @Req() req: any) {
    return this.notificationService.findOne(id, req.user.id);
  }

  @Patch('notifications/read-all')
  @Roles(Role.ADMIN, Role.STUDENT)
  @ApiOperation({ summary: 'Mark all notifications as read' })
  @ApiResponse({ status: 200, description: 'All notifications marked as read' })
  async markAllAsRead(@Req() req: any) {
    return this.notificationService.markAllAsRead(req.user.id);
  }

  @Patch('notifications/:id/read')
  @Roles(Role.ADMIN, Role.STUDENT)
  @ApiOperation({ summary: 'Mark notification as read' })
  @ApiResponse({ status: 200, description: 'Notification marked as read' })
  async markAsRead(@Param('id') id: string, @Req() req: any) {
    return this.notificationService.markAsRead(id, req.user.id);
  }

  @Delete('notifications/:id')
  @Roles(Role.ADMIN, Role.STUDENT)
  @ApiOperation({ summary: 'Delete notification' })
  @ApiResponse({
    status: 200,
    description: 'Notification deleted successfully',
  })
  async remove(@Param('id') id: string, @Req() req: any) {
    return this.notificationService.remove(id, req.user.id);
  }

  // Announcement Endpoints
  @Post('announcements')
  @Roles(Role.ADMIN)
  @ApiOperation({ summary: 'Create a new system announcement' })
  @ApiResponse({
    status: 201,
    description: 'Announcement created successfully',
  })
  async createAnnouncement(
    @Body() dto: CreateAnnouncementDto,
    @Req() req: any,
  ) {
    return this.notificationService.createAnnouncement(dto, req.user.id);
  }

  @Get('announcements')
  @Roles(Role.ADMIN, Role.STUDENT)
  @ApiOperation({ summary: 'Get all published announcements' })
  @ApiResponse({
    status: 200,
    description: 'Announcements retrieved successfully',
  })
  async findAllAnnouncements() {
    return this.notificationService.findAllAnnouncements();
  }
}

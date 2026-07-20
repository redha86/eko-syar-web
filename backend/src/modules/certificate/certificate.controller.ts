import {
  Controller,
  Get,
  Post,
  Param,
  Query,
  UseGuards,
  Req,
  Res,
  Body,
} from '@nestjs/common';
import {
  ApiTags,
  ApiOperation,
  ApiResponse,
  ApiBearerAuth,
} from '@nestjs/swagger';
import { CertificateService } from './certificate.service';
import { CertificateQueryDto } from './dto/certificate-query.dto';
import { JwtAuthGuard } from '../../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../../auth/guards/roles.guard';
import { Roles } from '../../auth/decorators/roles.decorator';
import { Role } from '@prisma/client';
import type { Response } from 'express';

@ApiTags('Certificate Management')
@Controller()
export class CertificateController {
  constructor(private readonly certificateService: CertificateService) {}

  @Get('certificates')
  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(Role.ADMIN, Role.STUDENT)
  @ApiOperation({
    summary: 'Get all certificates with pagination, filtering, and search',
  })
  @ApiResponse({
    status: 200,
    description: 'Certificates retrieved successfully',
  })
  async findAll(@Query() query: CertificateQueryDto, @Req() req: any) {
    return this.certificateService.findAll(query, req.user.id, req.user.role);
  }

  @Get('certificates/verify/:certificateNumber')
  @ApiOperation({
    summary: 'Verify certificate by certificate number (Public)',
  })
  @ApiResponse({ status: 200, description: 'Certificate verification result' })
  async verify(@Param('certificateNumber') certificateNumber: string) {
    return this.certificateService.verify(certificateNumber);
  }

  @Get('certificates/:id')
  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(Role.ADMIN, Role.STUDENT)
  @ApiOperation({ summary: 'Get certificate by ID' })
  @ApiResponse({
    status: 200,
    description: 'Certificate retrieved successfully',
  })
  @ApiResponse({ status: 404, description: 'Certificate not found' })
  async findOne(@Param('id') id: string, @Req() req: any) {
    return this.certificateService.findOne(id, req.user.id, req.user.role);
  }

  @Get('certificates/download/:id')
  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(Role.ADMIN, Role.STUDENT)
  @ApiOperation({ summary: 'Download certificate PDF' })
  @ApiResponse({ status: 200, description: 'Certificate PDF file' })
  async download(
    @Param('id') id: string,
    @Req() req: any,
    @Res() res: Response,
  ) {
    const buffer = await this.certificateService.download(
      id,
      req.user.id,
      req.user.role,
    );
    res.setHeader('Content-Type', 'application/pdf');
    res.setHeader(
      'Content-Disposition',
      `attachment; filename=certificate_${id}.pdf`,
    );
    res.send(buffer);
  }

  @Post('certificates/generate')
  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(Role.ADMIN)
  @ApiOperation({
    summary: 'Manually generate certificate for student and module',
  })
  @ApiResponse({
    status: 201,
    description: 'Certificate generated successfully',
  })
  async generate(
    @Body('studentId') studentId: string,
    @Body('moduleId') moduleId: string,
  ) {
    return this.certificateService.generate(studentId, moduleId);
  }
}

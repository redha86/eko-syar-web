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
  UseInterceptors,
  UploadedFile,
} from '@nestjs/common';
import {
  ApiTags,
  ApiOperation,
  ApiResponse,
  ApiBearerAuth,
  ApiConsumes,
} from '@nestjs/swagger';
import { ModuleService } from './module.service';
import { CreateCategoryDto } from './dto/create-category.dto';
import { CreateModuleDto } from './dto/create-module.dto';
import { ModuleQueryDto } from './dto/module-query.dto';
import { JwtAuthGuard } from '../../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../../auth/guards/roles.guard';
import { Roles } from '../../auth/decorators/roles.decorator';
import { Role } from '@prisma/client';
import { FileInterceptor } from '@nestjs/platform-express';
import { diskStorage } from 'multer';
import { extname } from 'path';

@ApiTags('Learning Module Management')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard, RolesGuard)
@Controller()
export class ModuleController {
  constructor(private readonly moduleService: ModuleService) {}

  // Category Endpoints
  @Get('module-categories')
  @Roles(Role.ADMIN, Role.STUDENT)
  @ApiOperation({ summary: 'Get all module categories' })
  @ApiResponse({
    status: 200,
    description: 'Categories retrieved successfully',
  })
  async findAllCategories() {
    return this.moduleService.findAllCategories();
  }

  @Post('module-categories')
  @Roles(Role.ADMIN)
  @ApiOperation({ summary: 'Create a new module category' })
  @ApiResponse({ status: 201, description: 'Category created successfully' })
  async createCategory(@Body() dto: CreateCategoryDto) {
    return this.moduleService.createCategory(dto);
  }

  @Put('module-categories/:id')
  @Roles(Role.ADMIN)
  @ApiOperation({ summary: 'Update module category' })
  @ApiResponse({ status: 200, description: 'Category updated successfully' })
  async updateCategory(
    @Param('id') id: string,
    @Body() dto: CreateCategoryDto,
  ) {
    return this.moduleService.updateCategory(id, dto);
  }

  @Delete('module-categories/:id')
  @Roles(Role.ADMIN)
  @ApiOperation({ summary: 'Delete module category' })
  @ApiResponse({ status: 200, description: 'Category deleted successfully' })
  async removeCategory(@Param('id') id: string) {
    return this.moduleService.removeCategory(id);
  }

  // Module Endpoints
  @Get('modules')
  @Roles(Role.ADMIN, Role.STUDENT)
  @ApiOperation({
    summary: 'Get all modules with pagination, filtering, and search',
  })
  @ApiResponse({ status: 200, description: 'Modules retrieved successfully' })
  async findAll(@Query() query: ModuleQueryDto) {
    return this.moduleService.findAll(query);
  }

  @Get('modules/:id')
  @Roles(Role.ADMIN, Role.STUDENT)
  @ApiOperation({ summary: 'Get module by ID' })
  @ApiResponse({ status: 200, description: 'Module retrieved successfully' })
  @ApiResponse({ status: 404, description: 'Module not found' })
  async findOne(@Param('id') id: string) {
    return this.moduleService.findOne(id);
  }

  @Post('modules')
  @Roles(Role.ADMIN)
  @ApiOperation({ summary: 'Create a new module' })
  @ApiResponse({ status: 201, description: 'Module created successfully' })
  async create(@Body() dto: CreateModuleDto) {
    return this.moduleService.create(dto);
  }

  @Put('modules/:id')
  @Roles(Role.ADMIN)
  @ApiOperation({ summary: 'Update module' })
  @ApiResponse({ status: 200, description: 'Module updated successfully' })
  async update(@Param('id') id: string, @Body() dto: CreateModuleDto) {
    return this.moduleService.update(id, dto);
  }

  @Delete('modules/:id')
  @Roles(Role.ADMIN)
  @ApiOperation({ summary: 'Delete module' })
  @ApiResponse({ status: 200, description: 'Module deleted successfully' })
  async remove(@Param('id') id: string) {
    return this.moduleService.remove(id);
  }

  @Patch('modules/:id/publish')
  @Roles(Role.ADMIN)
  @ApiOperation({ summary: 'Publish module' })
  @ApiResponse({ status: 200, description: 'Module published successfully' })
  async publish(@Param('id') id: string) {
    return this.moduleService.publish(id);
  }

  @Patch('modules/:id/archive')
  @Roles(Role.ADMIN)
  @ApiOperation({ summary: 'Archive module' })
  @ApiResponse({ status: 200, description: 'Module archived successfully' })
  async archive(@Param('id') id: string) {
    return this.moduleService.archive(id);
  }

  @Post('modules/:id/upload-pdf')
  @Roles(Role.ADMIN)
  @UseInterceptors(
    FileInterceptor('file', {
      storage: diskStorage({
        destination: './uploads/pdf',
        filename: (req, file, cb) => {
          const uniqueSuffix =
            Date.now() + '-' + Math.round(Math.random() * 1e9);
          cb(
            null,
            `${file.fieldname}-${uniqueSuffix}${extname(file.originalname)}`,
          );
        },
      }),
      fileFilter: (req, file, cb) => {
        if (!file.originalname.match(/\.(pdf|ppt|pptx)$/)) {
          return cb(
            new Error('Only PDF, PPT, or PPTX files are allowed!'),
            false,
          );
        }
        cb(null, true);
      },
    }),
  )
  @ApiConsumes('multipart/form-data')
  @ApiOperation({ summary: 'Upload PDF/PPT/PPTX material for module' })
  @ApiResponse({ status: 200, description: 'Material uploaded successfully' })
  async uploadPdf(
    @Param('id') id: string,
    @UploadedFile() file: Express.Multer.File,
  ) {
    return this.moduleService.uploadPdf(id, file);
  }

  @Post('modules/:id/upload-thumbnail')
  @Roles(Role.ADMIN)
  @UseInterceptors(
    FileInterceptor('file', {
      storage: diskStorage({
        destination: './uploads/thumbnails',
        filename: (req, file, cb) => {
          const uniqueSuffix =
            Date.now() + '-' + Math.round(Math.random() * 1e9);
          cb(
            null,
            `${file.fieldname}-${uniqueSuffix}${extname(file.originalname)}`,
          );
        },
      }),
      fileFilter: (req, file, cb) => {
        if (!file.originalname.match(/\.(jpg|jpeg|png)$/)) {
          return cb(new Error('Only image files are allowed!'), false);
        }
        cb(null, true);
      },
    }),
  )
  @ApiConsumes('multipart/form-data')
  @ApiOperation({ summary: 'Upload thumbnail for module' })
  @ApiResponse({ status: 200, description: 'Thumbnail uploaded successfully' })
  async uploadThumbnail(
    @Param('id') id: string,
    @UploadedFile() file: Express.Multer.File,
  ) {
    return this.moduleService.uploadThumbnail(id, file);
  }
}

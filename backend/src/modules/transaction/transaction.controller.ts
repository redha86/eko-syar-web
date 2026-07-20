import {
  Controller,
  Get,
  Post,
  Patch,
  Body,
  Param,
  Query,
  UseGuards,
  Req,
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
import { TransactionService } from './transaction.service';
import { CreateTransactionDto } from './dto/create-transaction.dto';
import { VerifyPaymentDto } from './dto/verify-payment.dto';
import { TransactionQueryDto } from './dto/transaction-query.dto';
import { JwtAuthGuard } from '../../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../../auth/guards/roles.guard';
import { Roles } from '../../auth/decorators/roles.decorator';
import { Role } from '@prisma/client';
import { FileInterceptor } from '@nestjs/platform-express';
import { diskStorage } from 'multer';
import { extname } from 'path';

@ApiTags('Transaction Management')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard, RolesGuard)
@Controller('transactions')
export class TransactionController {
  constructor(private readonly transactionService: TransactionService) {}

  @Get()
  @Roles(Role.ADMIN, Role.STUDENT)
  @ApiOperation({
    summary: 'Get all transactions with pagination, filtering, and search',
  })
  @ApiResponse({
    status: 200,
    description: 'Transactions retrieved successfully',
  })
  async findAll(@Query() query: TransactionQueryDto, @Req() req: any) {
    return this.transactionService.findAll(query, req.user.id, req.user.role);
  }

  @Get(':id')
  @Roles(Role.ADMIN, Role.STUDENT)
  @ApiOperation({ summary: 'Get transaction by ID' })
  @ApiResponse({
    status: 200,
    description: 'Transaction retrieved successfully',
  })
  @ApiResponse({ status: 404, description: 'Transaction not found' })
  async findOne(@Param('id') id: string, @Req() req: any) {
    return this.transactionService.findOne(id, req.user.id, req.user.role);
  }

  @Post()
  @Roles(Role.STUDENT)
  @ApiOperation({ summary: 'Create a new purchase request' })
  @ApiResponse({
    status: 201,
    description: 'Purchase request created successfully',
  })
  async create(@Body() dto: CreateTransactionDto, @Req() req: any) {
    return this.transactionService.create(dto, req.user.id);
  }

  @Post(':id/upload-proof')
  @Roles(Role.STUDENT)
  @UseInterceptors(
    FileInterceptor('file', {
      storage: diskStorage({
        destination: './uploads/payment-proofs',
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
        if (!file.originalname.match(/\.(jpg|jpeg|png|pdf)$/)) {
          return cb(
            new Error('Only JPG, JPEG, PNG, or PDF files are allowed!'),
            false,
          );
        }
        cb(null, true);
      },
    }),
  )
  @ApiConsumes('multipart/form-data')
  @ApiOperation({ summary: 'Upload payment proof for transaction' })
  @ApiResponse({
    status: 200,
    description: 'Payment proof uploaded successfully',
  })
  async uploadProof(
    @Param('id') id: string,
    @UploadedFile() file: Express.Multer.File,
    @Req() req: any,
  ) {
    return this.transactionService.uploadProof(id, file, req.user.id);
  }

  @Patch(':id/approve')
  @Roles(Role.ADMIN)
  @ApiOperation({ summary: 'Approve payment' })
  @ApiResponse({ status: 200, description: 'Payment approved successfully' })
  async approve(
    @Param('id') id: string,
    @Body() dto: VerifyPaymentDto,
    @Req() req: any,
  ) {
    return this.transactionService.approve(id, dto, req.user.id);
  }

  @Patch(':id/reject')
  @Roles(Role.ADMIN)
  @ApiOperation({ summary: 'Reject payment' })
  @ApiResponse({ status: 200, description: 'Payment rejected successfully' })
  async reject(
    @Param('id') id: string,
    @Body() dto: VerifyPaymentDto,
    @Req() req: any,
  ) {
    return this.transactionService.reject(id, dto, req.user.id);
  }
}

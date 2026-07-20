import {
  ExceptionFilter,
  Catch,
  ArgumentsHost,
  HttpException,
  HttpStatus,
} from '@nestjs/common';
import { Request, Response } from 'express';
import { LoggerService } from '../logger/logger.service';

interface ErrorResponse {
  message?: string | string[];
}

@Catch()
export class HttpExceptionFilter implements ExceptionFilter {
  constructor(private readonly logger: LoggerService) {}

  catch(exception: unknown, host: ArgumentsHost) {
    const ctx = host.switchToHttp();
    const response = ctx.getResponse<Response>();
    const request = ctx.getRequest<Request>();

    let statusCode = HttpStatus.INTERNAL_SERVER_ERROR;
    let message = 'Internal Server Error';
    let errors: Array<{ field: string; message: string }> = [];

    if (exception instanceof HttpException) {
      statusCode = exception.getStatus();
      const resBody = exception.getResponse() as string | ErrorResponse;

      if (typeof resBody === 'string') {
        message = resBody;
      } else if (resBody && typeof resBody === 'object') {
        if (Array.isArray(resBody.message)) {
          message = 'Validation Error';
          errors = resBody.message.map((msg: string) => {
            const firstWord = msg.split(' ')[0] || 'field';
            return {
              field: firstWord,
              message: msg,
            };
          });
        } else {
          message = resBody.message || exception.message;
        }
      }
    } else if (
      exception &&
      typeof exception === 'object' &&
      'code' in exception
    ) {
      const prismaError = exception as {
        code: string;
        meta?: { target?: string[] };
      };
      if (prismaError.code === 'P2002') {
        statusCode = HttpStatus.CONFLICT;
        message = 'Conflict Error';
        const target = prismaError.meta?.target
          ? prismaError.meta.target.join(', ')
          : 'field';
        errors = [{ field: target, message: `${target} already exists` }];
      } else if (prismaError.code === 'P2025') {
        statusCode = HttpStatus.NOT_FOUND;
        message = 'Record not found';
      } else {
        statusCode = HttpStatus.BAD_REQUEST;
        message = 'Database Error';
      }
    }

    const stack = exception instanceof Error ? exception.stack : undefined;

    // Log the error
    this.logger.error(
      {
        message,
        path: request.url,
        method: request.method,
        statusCode,
        errors,
      },
      stack,
      'HttpExceptionFilter',
    );

    response.status(statusCode).json({
      success: false,
      message,
      errors,
      statusCode,
      timestamp: new Date().toISOString(),
      path: request.url,
    });
  }
}

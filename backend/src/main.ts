import { NestFactory } from '@nestjs/core';
import { ValidationPipe } from '@nestjs/common';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { ConfigService } from '@nestjs/config';
import helmet from 'helmet';
import compression from 'compression';
import * as express from 'express';
import { join } from 'path';
import { AppModule } from './app.module';
import { LoggerService } from './logger/logger.service';
import { HttpExceptionFilter } from './filters/http-exception.filter';
import { ResponseInterceptor } from './interceptors/response.interceptor';

async function bootstrap() {
  const app = await NestFactory.create(AppModule, {
    bufferLogs: true,
  });

  const configService = app.get(ConfigService);
  const logger = app.get(LoggerService);

  // Set custom logger
  app.useLogger(logger);

  // Global Prefix
  app.setGlobalPrefix('api/v1');

  // Serve static files
  app.use('/uploads', express.static(join(process.cwd(), 'uploads')));

  // Security & Middleware
  app.use(helmet());
  app.use(compression());

  // CORS
  const frontendUrl =
    configService.get<string>('FRONTEND_URL') || 'http://localhost:5173';
  app.enableCors({
    origin: [frontendUrl],
    credentials: true,
    methods: 'GET,HEAD,PUT,PATCH,POST,DELETE,OPTIONS',
  });

  // Global Pipes, Filters, and Interceptors
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      transform: true,
      forbidNonWhitelisted: true,
      errorHttpStatusCode: 422,
    }),
  );

  app.useGlobalFilters(new HttpExceptionFilter(logger));
  app.useGlobalInterceptors(new ResponseInterceptor());

  // Swagger Documentation
  const swaggerEnabled =
    configService.get<string>('SWAGGER_ENABLED') === 'true';
  const swaggerPath = configService.get<string>('SWAGGER_PATH') || 'api/docs';

  if (swaggerEnabled) {
    const config = new DocumentBuilder()
      .setTitle('LMS Ekonomi Syariah UISI')
      .setDescription('API Documentation for LMS Ekonomi Syariah UISI')
      .setVersion('1.0.0')
      .addBearerAuth()
      .build();
    const document = SwaggerModule.createDocument(app, config);
    SwaggerModule.setup(swaggerPath, app, document);
  }

  const port = configService.get<number>('PORT') || 3000;
  await app.listen(port);
  logger.log(
    `Application is running on: http://localhost:${port}/api/v1`,
    'Bootstrap',
  );
  if (swaggerEnabled) {
    logger.log(
      `Swagger documentation is available on: http://localhost:${port}/${swaggerPath}`,
      'Bootstrap',
    );
  }
}
void bootstrap();

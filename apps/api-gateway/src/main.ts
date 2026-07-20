import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common';
import {
  AllExceptionsFilter,
  HttpExceptionFilter,
  SERVICES_PORT,
  TransformInterceptor,
} from '@app/common';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  app.enableCors({
    origin: ['http://localhost:4000', 'https://mytrusteddomain.com'].filter(
      Boolean,
    ),
    credentials: true,
    methods: ['GET', 'HEAD', 'PUT', 'PATCH', 'POST', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization'],
  });

  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
    }),
  );

  // Global interceptors, filters, and other middlewares can be set up here
  app.useGlobalInterceptors(new TransformInterceptor());

  //Note: Filters are applied in a reversed order
  app.useGlobalFilters(new AllExceptionsFilter(), new HttpExceptionFilter());
  await app.listen(SERVICES_PORT.API_GATEWAY);
  console.log(
    `Event Flow Application is running on port: ${SERVICES_PORT.API_GATEWAY}`,
  );
}
bootstrap();

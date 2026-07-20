import { NestFactory } from '@nestjs/core';
import { EventServiceModule } from './event-service.module';
import { SERVICES_PORT } from '@app/common';
import { ValidationPipe } from '@nestjs/common';

async function bootstrap() {
  const app = await NestFactory.create(EventServiceModule);
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
    }),
  );
  await app.listen(SERVICES_PORT.EVENTS_SERVICE);
}
bootstrap();

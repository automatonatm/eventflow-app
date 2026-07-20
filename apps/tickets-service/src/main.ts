import { NestFactory } from '@nestjs/core';
import { TicketsServiceModule } from './tickets-service.module';
import { SERVICES_PORT } from '@app/common';

async function bootstrap() {
  const app = await NestFactory.create(TicketsServiceModule);
  await app.listen(SERVICES_PORT.TICKETS_SERVICE);
  console.log(
    `Tickets Service is running on port: ${SERVICES_PORT.TICKETS_SERVICE}`,
  );
}
bootstrap();

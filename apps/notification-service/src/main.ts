import { NestFactory } from '@nestjs/core';
import { NotificationServiceModule } from './notification-service.module';
import { SERVICES_PORT } from '@app/common';
import { MicroserviceOptions, Transport } from '@nestjs/microservices';
import { KAFKA_BROKER, KAFKA_CLIENT_ID } from '@app/kafka';

async function bootstrap() {
  const app = await NestFactory.create(NotificationServiceModule);

  // Connect Kafka
  app.connectMicroservice<MicroserviceOptions>({
    transport: Transport.KAFKA,
    options: {
      client: {
        clientId: `${KAFKA_CLIENT_ID}-notifications`,
        brokers: [KAFKA_BROKER],
      },
      consumer: {
        groupId: `notifications-consumer-group`,
      },
    },
  });

  // start microservices (kafka consumer)
  await app.startAllMicroservices();

  await app.listen(SERVICES_PORT.NOTIFICATIONS_SERVICE);
  console.log(
    'Notification Service is running on port',
    SERVICES_PORT.NOTIFICATIONS_SERVICE,
  );
}
bootstrap();

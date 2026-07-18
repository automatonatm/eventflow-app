import { Inject, Injectable, Logger, OnModuleInit } from '@nestjs/common';
import { KAFKA_SERVICE, KAFKA_TOPICS } from '@app/kafka';
import { ClientKafka } from '@nestjs/microservices';

@Injectable()
export class AuthServiceService implements OnModuleInit {
  private readonly logger = new Logger(AuthServiceService.name);
  constructor(
    @Inject(KAFKA_SERVICE)
    private readonly kafkaClient: ClientKafka,
  ) {}

  async onModuleInit() {
    await this.connectToKafka();
  }

  registeruser(user: { name: string; email: string }) {
    this.kafkaClient.emit(KAFKA_TOPICS.USER_REGISTERED, {
      ...user,
      timestamp: new Date().toISOString(),
    });

    return {
      message: `User ${user.name} registered successfully`,
      user,
    };
  }

  private async connectToKafka() {
    try {
      await this.kafkaClient.connect();
      this.logger.log('Kafka Producer connected');
    } catch (error) {
      this.logger.error('Failed to connect to Kafka', error);
      throw error;
    }
  }
}

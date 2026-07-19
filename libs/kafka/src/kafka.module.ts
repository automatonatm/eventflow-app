import { DynamicModule, Module } from '@nestjs/common';
import { ClientsModule, Transport } from '@nestjs/microservices';
import { ConfigService } from '@nestjs/config';
import {
  KAFKA_BROKER,
  KAFKA_CLIENT_ID,
  KAFKA_CONSUMER_GROUP,
} from './constants/kafka.constant';
export const KAFKA_SERVICE = 'KAFKA_SERVICE';

@Module({})
export class KafkaModule {
  static register(consumerGroup?: string): DynamicModule {
    return {
      module: KafkaModule,
      exports: [ClientsModule],
      imports: [
        ClientsModule.registerAsync([
          {
            name: KAFKA_SERVICE,
            useFactory: (configService: ConfigService) => ({
              transport: Transport.KAFKA,
              options: {
                client: {
                  clientId: configService.get<string>(
                    'KAFKA_CLIENT_ID',
                    KAFKA_CLIENT_ID,
                  ),
                  brokers: [
                    configService.get<string>('KAFKA_BROKER', KAFKA_BROKER),
                  ],
                },
                consumer: {
                  groupId:
                    consumerGroup ??
                    configService.get<string>(
                      'KAFKA_CONSUMER_GROUP',
                      KAFKA_CONSUMER_GROUP,
                    ),
                },
              },
            }),
            inject: [ConfigService],
          },
        ]),
      ],
    };
  }
}

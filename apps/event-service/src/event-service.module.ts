import { Module } from '@nestjs/common';
import { EventServiceController } from './event-service.controller';
import { EventServiceService } from './event-service.service';
import { KafkaModule } from '@app/kafka';
import { DatabaseModule, DatabaseService } from '@app/database';
import { ConfigModule } from '@nestjs/config';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
    }),
    KafkaModule.register('event-service-group'),
    DatabaseModule,
  ],
  controllers: [EventServiceController],
  providers: [EventServiceService, DatabaseService],
})
export class EventServiceModule {}

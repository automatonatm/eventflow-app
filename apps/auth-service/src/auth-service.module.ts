import { Module } from '@nestjs/common';
import { KafkaModule } from '@app/kafka';
import { AuthServiceController } from './auth-service.controller';
import { AuthServiceService } from './auth-service.service';

@Module({
  imports: [KafkaModule.register('auth-service-group')],
  controllers: [AuthServiceController],
  providers: [AuthServiceService],
})
export class AuthServiceModule {}

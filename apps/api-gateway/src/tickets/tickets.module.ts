import { HttpModule } from '@nestjs/axios';
import { Module } from '@nestjs/common';
import { TicketsService } from './tickets.service';
import { TicketsController } from './tickets.controller';

@Module({
  imports: [HttpModule],
  controllers: [TicketsController],
  providers: [TicketsService],
})
export class TicketsModule {}

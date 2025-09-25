import { Module } from '@nestjs/common';
import { SupportController } from './support.controller';
import { SupportService } from './support.service';
import { ChatService } from './chat.service';
import { TicketService } from './ticket.service';
import { PrismaModule } from '../prisma/prisma.module';
import { RedisModule } from '../redis/redis.module';

@Module({
  imports: [PrismaModule, RedisModule],
  controllers: [SupportController],
  providers: [SupportService, ChatService, TicketService],
  exports: [SupportService, ChatService, TicketService],
})
export class SupportModule {}





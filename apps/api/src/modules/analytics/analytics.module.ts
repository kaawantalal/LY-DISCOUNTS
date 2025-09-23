import { Module } from '@nestjs/common';
import { AnalyticsController } from './analytics.controller';
import { AnalyticsService } from './analytics.service';
import { MerchantAnalyticsService } from './merchant-analytics.service';
import { UserAnalyticsService } from './user-analytics.service';
import { PrismaModule } from '../prisma/prisma.module';

@Module({
  imports: [PrismaModule],
  controllers: [AnalyticsController],
  providers: [AnalyticsService, MerchantAnalyticsService, UserAnalyticsService],
  exports: [AnalyticsService, MerchantAnalyticsService, UserAnalyticsService],
})
export class AnalyticsModule {}



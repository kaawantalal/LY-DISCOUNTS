import { Injectable } from '@nestjs/common';
import { MerchantAnalyticsService } from './merchant-analytics.service';
import { UserAnalyticsService } from './user-analytics.service';

@Injectable()
export class AnalyticsService {
  constructor(
    private merchantAnalyticsService: MerchantAnalyticsService,
    private userAnalyticsService: UserAnalyticsService,
  ) {}

  async getMerchantAnalytics(merchantId: string, period: string = '30d') {
    return this.merchantAnalyticsService.getMerchantDashboard(merchantId, period);
  }

  async getUserAnalytics(userId: string) {
    return this.userAnalyticsService.getUserDashboard(userId);
  }

  async getSystemAnalytics(period: string = '30d') {
    // System-wide analytics for admin dashboard
    return {
      totalUsers: 0, // TODO: Implement
      totalMerchants: 0, // TODO: Implement
      totalOrders: 0, // TODO: Implement
      totalRevenue: 0, // TODO: Implement
      activeOffers: 0, // TODO: Implement
    };
  }
}





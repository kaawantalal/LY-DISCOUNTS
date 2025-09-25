import { MerchantAnalyticsService } from './merchant-analytics.service';
import { UserAnalyticsService } from './user-analytics.service';
export declare class AnalyticsService {
    private merchantAnalyticsService;
    private userAnalyticsService;
    constructor(merchantAnalyticsService: MerchantAnalyticsService, userAnalyticsService: UserAnalyticsService);
    getMerchantAnalytics(merchantId: string, period?: string): Promise<import("./merchant-analytics.service").MerchantAnalytics>;
    getUserAnalytics(userId: string): Promise<import("./user-analytics.service").UserAnalytics>;
    getSystemAnalytics(period?: string): Promise<{
        totalUsers: number;
        totalMerchants: number;
        totalOrders: number;
        totalRevenue: number;
        activeOffers: number;
    }>;
}
//# sourceMappingURL=analytics.service.d.ts.map
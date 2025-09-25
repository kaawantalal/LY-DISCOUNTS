import { AnalyticsService } from './analytics.service';
export declare class AnalyticsController {
    private readonly analyticsService;
    constructor(analyticsService: AnalyticsService);
    getUserAnalytics(req: any): Promise<import("./user-analytics.service").UserAnalytics>;
    getMerchantAnalytics(req: any, period?: string): Promise<import("./merchant-analytics.service").MerchantAnalytics>;
    getMerchantAnalyticsById(merchantId: string, period?: string): Promise<import("./merchant-analytics.service").MerchantAnalytics>;
    getSystemAnalytics(period?: string): Promise<{
        totalUsers: number;
        totalMerchants: number;
        totalOrders: number;
        totalRevenue: number;
        activeOffers: number;
    }>;
}
//# sourceMappingURL=analytics.controller.d.ts.map
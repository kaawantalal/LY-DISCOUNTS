import { PrismaService } from '../prisma/prisma.service';
export interface MerchantAnalytics {
    totalSales: number;
    totalOrders: number;
    averageOrderValue: number;
    conversionRate: number;
    customerRetentionRate: number;
    topProducts: any[];
    customerSegments: any[];
    revenueByPeriod: any[];
    offerPerformance: any[];
}
export declare class MerchantAnalyticsService {
    private prisma;
    constructor(prisma: PrismaService);
    getMerchantDashboard(merchantId: string, period?: string): Promise<MerchantAnalytics>;
    getSalesMetrics(merchantId: string, period: string): Promise<unknown>;
    getCustomerInsights(merchantId: string, period: string): Promise<any>;
    getOfferPerformance(merchantId: string, period: string): Promise<unknown>;
    private getTotalSales;
    private getTotalOrders;
    private getAverageOrderValue;
    private getConversionRate;
    private getCustomerRetentionRate;
    private getTopProducts;
    private getRevenueByPeriod;
    private getDateRange;
}
//# sourceMappingURL=merchant-analytics.service.d.ts.map
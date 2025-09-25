import { PrismaService } from '../prisma/prisma.service';
export interface UserAnalytics {
    totalSpent: number;
    totalOrders: number;
    averageOrderValue: number;
    favoriteCategories: any[];
    loyaltyPoints: number;
    tier: string;
    purchaseHistory: any[];
    recommendations: any[];
}
export declare class UserAnalyticsService {
    private prisma;
    constructor(prisma: PrismaService);
    getUserDashboard(userId: string): Promise<UserAnalytics>;
    getUserBehaviorAnalytics(userId: string, period?: string): Promise<any>;
    getUserPreferences(userId: string): Promise<unknown>;
    getRecommendations(userId: string): Promise<any[]>;
    getLoyaltyAnalytics(userId: string): Promise<any>;
    private getTotalSpent;
    private getTotalOrders;
    private getAverageOrderValue;
    private getFavoriteCategories;
    private getLoyaltyPoints;
    private getUserTier;
    private getPurchaseHistory;
    private getPopularOffers;
    private calculateTier;
    private calculateLoyaltyPoints;
    private getDateRange;
}
//# sourceMappingURL=user-analytics.service.d.ts.map
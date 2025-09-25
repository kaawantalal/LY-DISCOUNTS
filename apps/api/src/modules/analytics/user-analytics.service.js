"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.UserAnalyticsService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../prisma/prisma.service");
let UserAnalyticsService = class UserAnalyticsService {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    async getUserDashboard(userId) {
        const [totalSpent, totalOrders, averageOrderValue, favoriteCategories, loyaltyPoints, tier, purchaseHistory, recommendations,] = await Promise.all([
            this.getTotalSpent(userId),
            this.getTotalOrders(userId),
            this.getAverageOrderValue(userId),
            this.getFavoriteCategories(userId),
            this.getLoyaltyPoints(userId),
            this.getUserTier(userId),
            this.getPurchaseHistory(userId),
            this.getRecommendations(userId),
        ]);
        return {
            totalSpent,
            totalOrders,
            averageOrderValue,
            favoriteCategories,
            loyaltyPoints,
            tier,
            purchaseHistory,
            recommendations,
        };
    }
    async getUserBehaviorAnalytics(userId, period = '30d') {
        const dateRange = this.getDateRange(period);
        const behavior = await this.prisma.$queryRaw `
      SELECT 
        COUNT(DISTINCT DATE(o."createdAt")) as active_days,
        COUNT(o.id) as total_orders,
        SUM(o.total) as total_spent,
        AVG(o.total) as avg_order_value,
        MIN(o."createdAt") as first_order_date,
        MAX(o."createdAt") as last_order_date
      FROM "Order" o
      WHERE o."userId" = ${userId}
        AND o."createdAt" >= ${dateRange.start}
        AND o."createdAt" <= ${dateRange.end}
        AND o.status = 'completed'
    `;
        return behavior[0];
    }
    async getUserPreferences(userId) {
        const preferences = await this.prisma.$queryRaw `
      SELECT 
        c.id,
        c.name,
        COUNT(o.id) as order_count,
        SUM(oi.quantity * of.price) as total_spent
      FROM "Category" c
      JOIN "Offer" of ON c.id = of."categoryId"
      JOIN "OrderItem" oi ON of.id = oi."offerId"
      JOIN "Order" o ON oi."orderId" = o.id
      WHERE o."userId" = ${userId}
        AND o.status = 'completed'
      GROUP BY c.id, c.name
      ORDER BY total_spent DESC
    `;
        return preferences;
    }
    async getRecommendations(userId) {
        // Simple recommendation algorithm based on user's purchase history
        const userCategories = await this.getFavoriteCategories(userId);
        if (userCategories.length === 0) {
            // Return popular offers if user has no history
            return this.getPopularOffers();
        }
        const categoryIds = userCategories.map(cat => cat.id);
        const recommendations = await this.prisma.$queryRaw `
      SELECT 
        of.id,
        of.title,
        of.price,
        of."originalPrice",
        of.description,
        of.images,
        m.name as merchant_name,
        c.name as category_name,
        AVG(r.rating) as avg_rating,
        COUNT(r.id) as review_count
      FROM "Offer" of
      JOIN "Merchant" m ON of."merchantId" = m.id
      JOIN "Category" c ON of."categoryId" = c.id
      LEFT JOIN "Review" r ON of.id = r."offerId"
      WHERE c.id = ANY(${categoryIds})
        AND of.status = 'active'
        AND of."expiresAt" > NOW()
        AND of.id NOT IN (
          SELECT DISTINCT oi."offerId"
          FROM "OrderItem" oi
          JOIN "Order" o ON oi."orderId" = o.id
          WHERE o."userId" = ${userId}
        )
      GROUP BY of.id, of.title, of.price, of."originalPrice", of.description, of.images, m.name, c.name
      ORDER BY avg_rating DESC, review_count DESC
      LIMIT 10
    `;
        return recommendations;
    }
    async getLoyaltyAnalytics(userId) {
        const loyalty = await this.prisma.$queryRaw `
      SELECT 
        COUNT(o.id) as total_orders,
        SUM(o.total) as total_spent,
        COUNT(DISTINCT DATE_TRUNC('month', o."createdAt")) as active_months,
        AVG(o.total) as avg_order_value
      FROM "Order" o
      WHERE o."userId" = ${userId}
        AND o.status = 'completed'
    `;
        const tier = this.calculateTier(loyalty[0]);
        const points = this.calculateLoyaltyPoints(loyalty[0]);
        return {
            ...loyalty[0],
            tier,
            points,
        };
    }
    async getTotalSpent(userId) {
        const result = await this.prisma.$queryRaw `
      SELECT SUM(total) as total
      FROM "Order"
      WHERE "userId" = ${userId} AND status = 'completed'
    `;
        return Number(result[0]?.total || 0);
    }
    async getTotalOrders(userId) {
        const count = await this.prisma.order.count({
            where: {
                userId,
                status: 'completed',
            },
        });
        return count;
    }
    async getAverageOrderValue(userId) {
        const result = await this.prisma.$queryRaw `
      SELECT AVG(total) as avg
      FROM "Order"
      WHERE "userId" = ${userId} AND status = 'completed'
    `;
        return Number(result[0]?.avg || 0);
    }
    async getFavoriteCategories(userId) {
        const categories = await this.prisma.$queryRaw `
      SELECT 
        c.id,
        c.name,
        COUNT(oi.id) as order_count,
        SUM(oi.quantity * of.price) as total_spent
      FROM "Category" c
      JOIN "Offer" of ON c.id = of."categoryId"
      JOIN "OrderItem" oi ON of.id = oi."offerId"
      JOIN "Order" o ON oi."orderId" = o.id
      WHERE o."userId" = ${userId}
        AND o.status = 'completed'
      GROUP BY c.id, c.name
      ORDER BY total_spent DESC
      LIMIT 5
    `;
        return categories;
    }
    async getLoyaltyPoints(userId) {
        // This would integrate with your loyalty system
        return 0; // Placeholder
    }
    async getUserTier(userId) {
        // This would integrate with your tier system
        return 'bronze'; // Placeholder
    }
    async getPurchaseHistory(userId) {
        const history = await this.prisma.order.findMany({
            where: {
                userId,
                status: 'completed',
            },
            include: {
                items: {
                    include: {
                        offer: {
                            include: {
                                merchant: true,
                                category: true,
                            },
                        },
                    },
                },
            },
            orderBy: {
                createdAt: 'desc',
            },
            take: 10,
        });
        return history;
    }
    async getPopularOffers() {
        const offers = await this.prisma.$queryRaw `
      SELECT 
        of.id,
        of.title,
        of.price,
        of."originalPrice",
        of.description,
        of.images,
        m.name as merchant_name,
        c.name as category_name,
        AVG(r.rating) as avg_rating,
        COUNT(r.id) as review_count,
        COUNT(oi.id) as order_count
      FROM "Offer" of
      JOIN "Merchant" m ON of."merchantId" = m.id
      JOIN "Category" c ON of."categoryId" = c.id
      LEFT JOIN "Review" r ON of.id = r."offerId"
      LEFT JOIN "OrderItem" oi ON of.id = oi."offerId"
      WHERE of.status = 'active'
        AND of."expiresAt" > NOW()
      GROUP BY of.id, of.title, of.price, of."originalPrice", of.description, of.images, m.name, c.name
      ORDER BY order_count DESC, avg_rating DESC
      LIMIT 10
    `;
        return offers;
    }
    calculateTier(loyaltyData) {
        const totalSpent = Number(loyaltyData.total_spent || 0);
        if (totalSpent >= 1000)
            return 'platinum';
        if (totalSpent >= 500)
            return 'gold';
        if (totalSpent >= 200)
            return 'silver';
        return 'bronze';
    }
    calculateLoyaltyPoints(loyaltyData) {
        const totalSpent = Number(loyaltyData.total_spent || 0);
        const orderCount = Number(loyaltyData.total_orders || 0);
        // 1 point per LYD spent + bonus points for frequent orders
        const spendPoints = Math.floor(totalSpent);
        const bonusPoints = orderCount * 10;
        return spendPoints + bonusPoints;
    }
    getDateRange(period) {
        const now = new Date();
        const start = new Date();
        switch (period) {
            case '7d':
                start.setDate(now.getDate() - 7);
                break;
            case '30d':
                start.setDate(now.getDate() - 30);
                break;
            case '90d':
                start.setDate(now.getDate() - 90);
                break;
            case '1y':
                start.setFullYear(now.getFullYear() - 1);
                break;
            default:
                start.setDate(now.getDate() - 30);
        }
        return { start, end: now };
    }
};
exports.UserAnalyticsService = UserAnalyticsService;
exports.UserAnalyticsService = UserAnalyticsService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], UserAnalyticsService);
//# sourceMappingURL=user-analytics.service.js.map
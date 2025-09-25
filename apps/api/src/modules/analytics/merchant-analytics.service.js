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
exports.MerchantAnalyticsService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../prisma/prisma.service");
let MerchantAnalyticsService = class MerchantAnalyticsService {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    async getMerchantDashboard(merchantId, period = '30d') {
        const dateRange = this.getDateRange(period);
        const [totalSales, totalOrders, averageOrderValue, conversionRate, customerRetentionRate, topProducts, revenueByPeriod, offerPerformance,] = await Promise.all([
            this.getTotalSales(merchantId, dateRange),
            this.getTotalOrders(merchantId, dateRange),
            this.getAverageOrderValue(merchantId, dateRange),
            this.getConversionRate(merchantId, dateRange),
            this.getCustomerRetentionRate(merchantId, dateRange),
            this.getTopProducts(merchantId, dateRange),
            this.getRevenueByPeriod(merchantId, dateRange),
            this.getOfferPerformance(merchantId, dateRange),
        ]);
        return {
            totalSales,
            totalOrders,
            averageOrderValue,
            conversionRate,
            customerRetentionRate,
            topProducts,
            customerSegments: [], // TODO: Implement customer segmentation
            revenueByPeriod,
            offerPerformance,
        };
    }
    async getSalesMetrics(merchantId, period) {
        const dateRange = this.getDateRange(period);
        const sales = await this.prisma.$queryRaw `
      SELECT 
        DATE(o."createdAt") as date,
        COUNT(*) as order_count,
        SUM(o.total) as total_revenue,
        AVG(o.total) as avg_order_value
      FROM "Order" o
      JOIN "OrderItem" oi ON o.id = oi."orderId"
      JOIN "Offer" of ON oi."offerId" = of.id
      WHERE of."merchantId" = ${merchantId}
        AND o."createdAt" >= ${dateRange.start}
        AND o."createdAt" <= ${dateRange.end}
        AND o.status = 'completed'
      GROUP BY DATE(o."createdAt")
      ORDER BY date
    `;
        return sales;
    }
    async getCustomerInsights(merchantId, period) {
        const dateRange = this.getDateRange(period);
        const customerInsights = await this.prisma.$queryRaw `
      SELECT 
        COUNT(DISTINCT o."userId") as unique_customers,
        COUNT(*) as total_orders,
        AVG(order_frequency.customer_orders) as avg_orders_per_customer,
        AVG(o.total) as avg_order_value
      FROM "Order" o
      JOIN "OrderItem" oi ON o.id = oi."orderId"
      JOIN "Offer" of ON oi."offerId" = of.id
      LEFT JOIN (
        SELECT 
          o2."userId",
          COUNT(*) as customer_orders
        FROM "Order" o2
        JOIN "OrderItem" oi2 ON o2.id = oi2."orderId"
        JOIN "Offer" of2 ON oi2."offerId" = of2.id
        WHERE of2."merchantId" = ${merchantId}
          AND o2."createdAt" >= ${dateRange.start}
          AND o2."createdAt" <= ${dateRange.end}
        GROUP BY o2."userId"
      ) order_frequency ON o."userId" = order_frequency."userId"
      WHERE of."merchantId" = ${merchantId}
        AND o."createdAt" >= ${dateRange.start}
        AND o."createdAt" <= ${dateRange.end}
        AND o.status = 'completed'
    `;
        return customerInsights[0];
    }
    async getOfferPerformance(merchantId, period) {
        const dateRange = this.getDateRange(period);
        const performance = await this.prisma.$queryRaw `
      SELECT 
        of.id,
        of.title,
        of.price,
        COUNT(oi.id) as times_ordered,
        SUM(oi.quantity) as total_quantity,
        SUM(oi.quantity * of.price) as total_revenue,
        AVG(r.rating) as avg_rating,
        COUNT(r.id) as review_count
      FROM "Offer" of
      LEFT JOIN "OrderItem" oi ON of.id = oi."offerId"
      LEFT JOIN "Order" o ON oi."orderId" = o.id AND o.status = 'completed'
      LEFT JOIN "Review" r ON of.id = r."offerId"
      WHERE of."merchantId" = ${merchantId}
        AND (o."createdAt" IS NULL OR (o."createdAt" >= ${dateRange.start} AND o."createdAt" <= ${dateRange.end}))
      GROUP BY of.id, of.title, of.price
      ORDER BY total_revenue DESC
    `;
        return performance;
    }
    async getTotalSales(merchantId, dateRange) {
        const result = await this.prisma.$queryRaw `
      SELECT SUM(o.total) as total
      FROM "Order" o
      JOIN "OrderItem" oi ON o.id = oi."orderId"
      JOIN "Offer" of ON oi."offerId" = of.id
      WHERE of."merchantId" = ${merchantId}
        AND o."createdAt" >= ${dateRange.start}
        AND o."createdAt" <= ${dateRange.end}
        AND o.status = 'completed'
    `;
        return Number(result[0]?.total || 0);
    }
    async getTotalOrders(merchantId, dateRange) {
        const result = await this.prisma.$queryRaw `
      SELECT COUNT(DISTINCT o.id) as count
      FROM "Order" o
      JOIN "OrderItem" oi ON o.id = oi."orderId"
      JOIN "Offer" of ON oi."offerId" = of.id
      WHERE of."merchantId" = ${merchantId}
        AND o."createdAt" >= ${dateRange.start}
        AND o."createdAt" <= ${dateRange.end}
        AND o.status = 'completed'
    `;
        return Number(result[0]?.count || 0);
    }
    async getAverageOrderValue(merchantId, dateRange) {
        const result = await this.prisma.$queryRaw `
      SELECT AVG(o.total) as avg
      FROM "Order" o
      JOIN "OrderItem" oi ON o.id = oi."orderId"
      JOIN "Offer" of ON oi."offerId" = of.id
      WHERE of."merchantId" = ${merchantId}
        AND o."createdAt" >= ${dateRange.start}
        AND o."createdAt" <= ${dateRange.end}
        AND o.status = 'completed'
    `;
        return Number(result[0]?.avg || 0);
    }
    async getConversionRate(merchantId, dateRange) {
        // This would need to be implemented based on your tracking of offer views vs purchases
        return 0; // Placeholder
    }
    async getCustomerRetentionRate(merchantId, dateRange) {
        // This would need to be implemented based on customer repeat purchase patterns
        return 0; // Placeholder
    }
    async getTopProducts(merchantId, dateRange) {
        const products = await this.prisma.$queryRaw `
      SELECT 
        of.id,
        of.title,
        SUM(oi.quantity) as total_quantity,
        SUM(oi.quantity * of.price) as total_revenue
      FROM "Offer" of
      JOIN "OrderItem" oi ON of.id = oi."offerId"
      JOIN "Order" o ON oi."orderId" = o.id
      WHERE of."merchantId" = ${merchantId}
        AND o."createdAt" >= ${dateRange.start}
        AND o."createdAt" <= ${dateRange.end}
        AND o.status = 'completed'
      GROUP BY of.id, of.title
      ORDER BY total_revenue DESC
      LIMIT 10
    `;
        return products;
    }
    async getRevenueByPeriod(merchantId, dateRange) {
        const revenue = await this.prisma.$queryRaw `
      SELECT 
        DATE_TRUNC('day', o."createdAt") as date,
        SUM(o.total) as revenue
      FROM "Order" o
      JOIN "OrderItem" oi ON o.id = oi."orderId"
      JOIN "Offer" of ON oi."offerId" = of.id
      WHERE of."merchantId" = ${merchantId}
        AND o."createdAt" >= ${dateRange.start}
        AND o."createdAt" <= ${dateRange.end}
        AND o.status = 'completed'
      GROUP BY DATE_TRUNC('day', o."createdAt")
      ORDER BY date
    `;
        return revenue;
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
exports.MerchantAnalyticsService = MerchantAnalyticsService;
exports.MerchantAnalyticsService = MerchantAnalyticsService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], MerchantAnalyticsService);
//# sourceMappingURL=merchant-analytics.service.js.map
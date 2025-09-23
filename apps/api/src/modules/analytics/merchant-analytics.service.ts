import { Injectable } from '@nestjs/common';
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

@Injectable()
export class MerchantAnalyticsService {
  constructor(private prisma: PrismaService) {}

  async getMerchantDashboard(merchantId: string, period: string = '30d'): Promise<MerchantAnalytics> {
    const dateRange = this.getDateRange(period);
    
    const [
      totalSales,
      totalOrders,
      averageOrderValue,
      conversionRate,
      customerRetentionRate,
      topProducts,
      revenueByPeriod,
      offerPerformance,
    ] = await Promise.all([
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

  async getSalesMetrics(merchantId: string, period: string) {
    const dateRange = this.getDateRange(period);
    
    const sales = await this.prisma.$queryRaw`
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

  async getCustomerInsights(merchantId: string, period: string) {
    const dateRange = this.getDateRange(period);
    
    const customerInsights = await this.prisma.$queryRaw`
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

  async getOfferPerformance(merchantId: string, period: string) {
    const dateRange = this.getDateRange(period);
    
    const performance = await this.prisma.$queryRaw`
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

  private async getTotalSales(merchantId: string, dateRange: any): Promise<number> {
    const result = await this.prisma.$queryRaw`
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

  private async getTotalOrders(merchantId: string, dateRange: any): Promise<number> {
    const result = await this.prisma.$queryRaw`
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

  private async getAverageOrderValue(merchantId: string, dateRange: any): Promise<number> {
    const result = await this.prisma.$queryRaw`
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

  private async getConversionRate(merchantId: string, dateRange: any): Promise<number> {
    // This would need to be implemented based on your tracking of offer views vs purchases
    return 0; // Placeholder
  }

  private async getCustomerRetentionRate(merchantId: string, dateRange: any): Promise<number> {
    // This would need to be implemented based on customer repeat purchase patterns
    return 0; // Placeholder
  }

  private async getTopProducts(merchantId: string, dateRange: any): Promise<any[]> {
    const products = await this.prisma.$queryRaw`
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

  private async getRevenueByPeriod(merchantId: string, dateRange: any): Promise<any[]> {
    const revenue = await this.prisma.$queryRaw`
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

  private getDateRange(period: string): { start: Date; end: Date } {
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
}



import { Injectable } from '@nestjs/common';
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

@Injectable()
export class UserAnalyticsService {
  constructor(private prisma: PrismaService) {}

  async getUserDashboard(userId: string): Promise<UserAnalytics> {
    const [
      totalSpent,
      totalOrders,
      averageOrderValue,
      favoriteCategories,
      loyaltyPoints,
      tier,
      purchaseHistory,
      recommendations,
    ] = await Promise.all([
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

  async getUserBehaviorAnalytics(userId: string, period: string = '30d') {
    const dateRange = this.getDateRange(period);
    
    const behavior = await this.prisma.$queryRaw`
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

  async getUserPreferences(userId: string) {
    const preferences = await this.prisma.$queryRaw`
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

  async getRecommendations(userId: string): Promise<any[]> {
    // Simple recommendation algorithm based on user's purchase history
    const userCategories = await this.getFavoriteCategories(userId);
    
    if (userCategories.length === 0) {
      // Return popular offers if user has no history
      return this.getPopularOffers();
    }

    const categoryIds = userCategories.map(cat => cat.id);
    
    const recommendations = await this.prisma.$queryRaw`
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

  async getLoyaltyAnalytics(userId: string) {
    const loyalty = await this.prisma.$queryRaw`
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

  private async getTotalSpent(userId: string): Promise<number> {
    const result = await this.prisma.$queryRaw`
      SELECT SUM(total) as total
      FROM "Order"
      WHERE "userId" = ${userId} AND status = 'completed'
    `;
    
    return Number(result[0]?.total || 0);
  }

  private async getTotalOrders(userId: string): Promise<number> {
    const count = await this.prisma.order.count({
      where: {
        userId,
        status: 'completed',
      },
    });
    
    return count;
  }

  private async getAverageOrderValue(userId: string): Promise<number> {
    const result = await this.prisma.$queryRaw`
      SELECT AVG(total) as avg
      FROM "Order"
      WHERE "userId" = ${userId} AND status = 'completed'
    `;
    
    return Number(result[0]?.avg || 0);
  }

  private async getFavoriteCategories(userId: string): Promise<any[]> {
    const categories = await this.prisma.$queryRaw`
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

  private async getLoyaltyPoints(userId: string): Promise<number> {
    // This would integrate with your loyalty system
    return 0; // Placeholder
  }

  private async getUserTier(userId: string): Promise<string> {
    // This would integrate with your tier system
    return 'bronze'; // Placeholder
  }

  private async getPurchaseHistory(userId: string): Promise<any[]> {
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

  private async getPopularOffers(): Promise<any[]> {
    const offers = await this.prisma.$queryRaw`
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

  private calculateTier(loyaltyData: any): string {
    const totalSpent = Number(loyaltyData.total_spent || 0);
    
    if (totalSpent >= 1000) return 'platinum';
    if (totalSpent >= 500) return 'gold';
    if (totalSpent >= 200) return 'silver';
    return 'bronze';
  }

  private calculateLoyaltyPoints(loyaltyData: any): number {
    const totalSpent = Number(loyaltyData.total_spent || 0);
    const orderCount = Number(loyaltyData.total_orders || 0);
    
    // 1 point per LYD spent + bonus points for frequent orders
    const spendPoints = Math.floor(totalSpent);
    const bonusPoints = orderCount * 10;
    
    return spendPoints + bonusPoints;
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



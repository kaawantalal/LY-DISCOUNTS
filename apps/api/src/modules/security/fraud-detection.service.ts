import { Injectable, Logger } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { RedisService } from '../redis/redis.service';

export interface FraudDetectionRule {
  id: string;
  name: string;
  description: string;
  severity: 'low' | 'medium' | 'high' | 'critical';
  enabled: boolean;
  conditions: any;
  action: 'block' | 'flag' | 'monitor';
}

export interface FraudAlert {
  id: string;
  userId: string;
  ruleId: string;
  severity: string;
  details: any;
  createdAt: Date;
  resolved: boolean;
}

@Injectable()
export class FraudDetectionService {
  private readonly logger = new Logger(FraudDetectionService.name);

  constructor(
    private prisma: PrismaService,
    private redisService: RedisService,
  ) {}

  async checkOrderFraud(userId: string, orderData: any): Promise<FraudAlert[]> {
    const alerts: FraudAlert[] = [];

    // Check for unusual order patterns
    const recentOrders = await this.getRecentOrders(userId, 24); // Last 24 hours
    if (recentOrders.length > 10) {
      alerts.push({
        id: this.generateAlertId(),
        userId,
        ruleId: 'high_order_frequency',
        severity: 'high',
        details: { orderCount: recentOrders.length, timeWindow: '24h' },
        createdAt: new Date(),
        resolved: false,
      });
    }

    // Check for unusual order amounts
    const avgOrderValue = await this.getAverageOrderValue(userId);
    if (orderData.total > avgOrderValue * 5) {
      alerts.push({
        id: this.generateAlertId(),
        userId,
        ruleId: 'unusual_order_amount',
        severity: 'medium',
        details: { orderAmount: orderData.total, avgAmount: avgOrderValue },
        createdAt: new Date(),
        resolved: false,
      });
    }

    // Check for rapid successive orders
    const lastOrder = await this.getLastOrder(userId);
    if (lastOrder && (Date.now() - lastOrder.createdAt.getTime()) < 60000) { // 1 minute
      alerts.push({
        id: this.generateAlertId(),
        userId,
        ruleId: 'rapid_successive_orders',
        severity: 'medium',
        details: { timeBetweenOrders: Date.now() - lastOrder.createdAt.getTime() },
        createdAt: new Date(),
        resolved: false,
      });
    }

    // Save alerts to database
    for (const alert of alerts) {
      await this.saveFraudAlert(alert);
    }

    return alerts;
  }

  async checkPaymentFraud(userId: string, paymentData: any): Promise<FraudAlert[]> {
    const alerts: FraudAlert[] = [];

    // Check for multiple payment attempts
    const recentPayments = await this.getRecentPaymentAttempts(userId, 1); // Last hour
    if (recentPayments.length > 3) {
      alerts.push({
        id: this.generateAlertId(),
        userId,
        ruleId: 'multiple_payment_attempts',
        severity: 'high',
        details: { attemptCount: recentPayments.length, timeWindow: '1h' },
        createdAt: new Date(),
        resolved: false,
      });
    }

    // Check for suspicious payment methods
    if (this.isSuspiciousPaymentMethod(paymentData.method)) {
      alerts.push({
        id: this.generateAlertId(),
        userId,
        ruleId: 'suspicious_payment_method',
        severity: 'medium',
        details: { paymentMethod: paymentData.method },
        createdAt: new Date(),
        resolved: false,
      });
    }

    return alerts;
  }

  async checkAccountFraud(userId: string, accountData: any): Promise<FraudAlert[]> {
    const alerts: FraudAlert[] = [];

    // Check for multiple accounts from same IP
    const accountsFromIP = await this.getAccountsFromIP(accountData.ipAddress);
    if (accountsFromIP.length > 5) {
      alerts.push({
        id: this.generateAlertId(),
        userId,
        ruleId: 'multiple_accounts_same_ip',
        severity: 'high',
        details: { ipAddress: accountData.ipAddress, accountCount: accountsFromIP.length },
        createdAt: new Date(),
        resolved: false,
      });
    }

    // Check for account age vs activity
    const accountAge = await this.getAccountAge(userId);
    const orderCount = await this.getOrderCount(userId);
    if (accountAge < 24 && orderCount > 5) { // New account with many orders
      alerts.push({
        id: this.generateAlertId(),
        userId,
        ruleId: 'new_account_high_activity',
        severity: 'medium',
        details: { accountAgeHours: accountAge, orderCount },
        createdAt: new Date(),
        resolved: false,
      });
    }

    return alerts;
  }

  async getFraudScore(userId: string): Promise<number> {
    const alerts = await this.getUnresolvedAlerts(userId);
    let score = 0;

    for (const alert of alerts) {
      switch (alert.severity) {
        case 'low':
          score += 1;
          break;
        case 'medium':
          score += 3;
          break;
        case 'high':
          score += 7;
          break;
        case 'critical':
          score += 15;
          break;
      }
    }

    return Math.min(score, 100); // Cap at 100
  }

  async shouldBlockUser(userId: string): Promise<boolean> {
    const score = await this.getFraudScore(userId);
    return score >= 50; // Block if fraud score >= 50
  }

  private async getRecentOrders(userId: string, hours: number): Promise<any[]> {
    const since = new Date(Date.now() - hours * 60 * 60 * 1000);
    return this.prisma.order.findMany({
      where: {
        userId,
        createdAt: { gte: since },
      },
    });
  }

  private async getAverageOrderValue(userId: string): Promise<number> {
    const result = await this.prisma.order.aggregate({
      where: { userId },
      _avg: { total: true },
    });
    return result._avg.total || 0;
  }

  private async getLastOrder(userId: string): Promise<any> {
    return this.prisma.order.findFirst({
      where: { userId },
      orderBy: { createdAt: 'desc' },
    });
  }

  private async getRecentPaymentAttempts(userId: string, hours: number): Promise<any[]> {
    const since = new Date(Date.now() - hours * 60 * 60 * 1000);
    return this.prisma.payment.findMany({
      where: {
        userId,
        createdAt: { gte: since },
      },
    });
  }

  private isSuspiciousPaymentMethod(method: string): boolean {
    const suspiciousMethods = ['prepaid_card', 'virtual_card', 'crypto'];
    return suspiciousMethods.includes(method);
  }

  private async getAccountsFromIP(ipAddress: string): Promise<any[]> {
    return this.prisma.user.findMany({
      where: { lastLoginIP: ipAddress },
    });
  }

  private async getAccountAge(userId: string): Promise<number> {
    const user = await this.prisma.user.findUnique({
      where: { id: userId },
      select: { createdAt: true },
    });
    
    if (!user) return 0;
    
    return (Date.now() - user.createdAt.getTime()) / (1000 * 60 * 60); // Hours
  }

  private async getOrderCount(userId: string): Promise<number> {
    return this.prisma.order.count({
      where: { userId },
    });
  }

  private async getUnresolvedAlerts(userId: string): Promise<FraudAlert[]> {
    return this.prisma.fraudAlert.findMany({
      where: {
        userId,
        resolved: false,
      },
    });
  }

  private async saveFraudAlert(alert: FraudAlert): Promise<void> {
    await this.prisma.fraudAlert.create({
      data: alert,
    });
  }

  private generateAlertId(): string {
    return crypto.randomBytes(16).toString('hex');
  }
}



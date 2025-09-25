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
export declare class FraudDetectionService {
    private prisma;
    private redisService;
    private readonly logger;
    constructor(prisma: PrismaService, redisService: RedisService);
    checkOrderFraud(userId: string, orderData: any): Promise<FraudAlert[]>;
    checkPaymentFraud(userId: string, paymentData: any): Promise<FraudAlert[]>;
    checkAccountFraud(userId: string, accountData: any): Promise<FraudAlert[]>;
    getFraudScore(userId: string): Promise<number>;
    shouldBlockUser(userId: string): Promise<boolean>;
    private getRecentOrders;
    private getAverageOrderValue;
    private getLastOrder;
    private getRecentPaymentAttempts;
    private isSuspiciousPaymentMethod;
    private getAccountsFromIP;
    private getAccountAge;
    private getOrderCount;
    private getUnresolvedAlerts;
    private saveFraudAlert;
    private generateAlertId;
}
//# sourceMappingURL=fraud-detection.service.d.ts.map
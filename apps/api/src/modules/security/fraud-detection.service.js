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
var FraudDetectionService_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.FraudDetectionService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../prisma/prisma.service");
const redis_service_1 = require("../redis/redis.service");
let FraudDetectionService = FraudDetectionService_1 = class FraudDetectionService {
    prisma;
    redisService;
    logger = new common_1.Logger(FraudDetectionService_1.name);
    constructor(prisma, redisService) {
        this.prisma = prisma;
        this.redisService = redisService;
    }
    async checkOrderFraud(userId, orderData) {
        const alerts = [];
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
    async checkPaymentFraud(userId, paymentData) {
        const alerts = [];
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
    async checkAccountFraud(userId, accountData) {
        const alerts = [];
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
    async getFraudScore(userId) {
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
    async shouldBlockUser(userId) {
        const score = await this.getFraudScore(userId);
        return score >= 50; // Block if fraud score >= 50
    }
    async getRecentOrders(userId, hours) {
        const since = new Date(Date.now() - hours * 60 * 60 * 1000);
        return this.prisma.order.findMany({
            where: {
                userId,
                createdAt: { gte: since },
            },
        });
    }
    async getAverageOrderValue(userId) {
        const result = await this.prisma.order.aggregate({
            where: { userId },
            _avg: { total: true },
        });
        return result._avg.total || 0;
    }
    async getLastOrder(userId) {
        return this.prisma.order.findFirst({
            where: { userId },
            orderBy: { createdAt: 'desc' },
        });
    }
    async getRecentPaymentAttempts(userId, hours) {
        const since = new Date(Date.now() - hours * 60 * 60 * 1000);
        return this.prisma.payment.findMany({
            where: {
                userId,
                createdAt: { gte: since },
            },
        });
    }
    isSuspiciousPaymentMethod(method) {
        const suspiciousMethods = ['prepaid_card', 'virtual_card', 'crypto'];
        return suspiciousMethods.includes(method);
    }
    async getAccountsFromIP(ipAddress) {
        return this.prisma.user.findMany({
            where: { lastLoginIP: ipAddress },
        });
    }
    async getAccountAge(userId) {
        const user = await this.prisma.user.findUnique({
            where: { id: userId },
            select: { createdAt: true },
        });
        if (!user)
            return 0;
        return (Date.now() - user.createdAt.getTime()) / (1000 * 60 * 60); // Hours
    }
    async getOrderCount(userId) {
        return this.prisma.order.count({
            where: { userId },
        });
    }
    async getUnresolvedAlerts(userId) {
        return this.prisma.fraudAlert.findMany({
            where: {
                userId,
                resolved: false,
            },
        });
    }
    async saveFraudAlert(alert) {
        await this.prisma.fraudAlert.create({
            data: alert,
        });
    }
    generateAlertId() {
        return crypto.randomBytes(16).toString('hex');
    }
};
exports.FraudDetectionService = FraudDetectionService;
exports.FraudDetectionService = FraudDetectionService = FraudDetectionService_1 = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService,
        redis_service_1.RedisService])
], FraudDetectionService);
//# sourceMappingURL=fraud-detection.service.js.map
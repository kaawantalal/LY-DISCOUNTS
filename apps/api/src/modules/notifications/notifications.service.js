"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
var NotificationsService_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.NotificationsService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../prisma/prisma.service");
const bull_1 = require("@nestjs/bull");
const Expo = __importStar(require("expo-server-sdk"));
let NotificationsService = NotificationsService_1 = class NotificationsService {
    prisma;
    notificationQueue;
    logger = new common_1.Logger(NotificationsService_1.name);
    expo = new Expo();
    constructor(prisma, notificationQueue) {
        this.prisma = prisma;
        this.notificationQueue = notificationQueue;
    }
    async registerToken(userId, token) {
        await this.prisma.user.update({
            where: { id: userId },
            data: { notificationToken: token },
        });
    }
    async sendDealAlert(offerId, targetUsers) {
        const offer = await this.prisma.offer.findUnique({
            where: { id: offerId },
            include: { merchant: true },
        });
        if (!offer)
            return;
        const users = targetUsers
            ? await this.prisma.user.findMany({ where: { id: { in: targetUsers } } })
            : await this.getUsersInterestedInCategory(offer.categoryId);
        for (const user of users) {
            if (user.notificationToken) {
                await this.notificationQueue.add('deal-alert', {
                    userId: user.id,
                    token: user.notificationToken,
                    offerId,
                    title: this.getLocalizedTitle('deal', user.locale),
                    body: this.getLocalizedBody('deal', user.locale, offer),
                    data: { type: 'deal', offerId, merchantId: offer.merchantId },
                });
            }
        }
    }
    async sendOrderUpdate(orderId, status) {
        const order = await this.prisma.order.findUnique({
            where: { id: orderId },
            include: { user: true },
        });
        if (!order || !order.user.notificationToken)
            return;
        await this.notificationQueue.add('order-update', {
            userId: order.userId,
            token: order.user.notificationToken,
            orderId,
            title: this.getLocalizedTitle('order', order.user.locale),
            body: this.getLocalizedBody('order', order.user.locale, { status, orderId }),
            data: { type: 'order', orderId, status },
        });
    }
    async sendLocationBasedNotifications(latitude, longitude, radius = 5) {
        const nearbyOffers = await this.getNearbyOffers(latitude, longitude, radius);
        if (nearbyOffers.length === 0)
            return;
        const users = await this.getUsersInArea(latitude, longitude, radius);
        for (const user of users) {
            if (user.notificationToken) {
                await this.notificationQueue.add('location-alert', {
                    userId: user.id,
                    token: user.notificationToken,
                    offers: nearbyOffers,
                    title: this.getLocalizedTitle('location', user.locale),
                    body: this.getLocalizedBody('location', user.locale, { count: nearbyOffers.length }),
                    data: { type: 'location', offers: nearbyOffers },
                });
            }
        }
    }
    async sendLoyaltyReward(userId, rewardData) {
        const user = await this.prisma.user.findUnique({
            where: { id: userId },
        });
        if (!user || !user.notificationToken)
            return;
        await this.notificationQueue.add('loyalty-reward', {
            userId: user.id,
            token: user.notificationToken,
            title: this.getLocalizedTitle('loyalty', user.locale),
            body: this.getLocalizedBody('loyalty', user.locale, rewardData),
            data: { type: 'loyalty', ...rewardData },
        });
    }
    async processNotification(job) {
        const { token, title, body, data } = job.data;
        if (!Expo.isExpoPushToken(token)) {
            this.logger.error(`Invalid push token: ${token}`);
            return;
        }
        const message = {
            to: token,
            sound: 'default',
            title,
            body,
            data,
            priority: 'high',
        };
        try {
            const ticket = await this.expo.sendPushNotificationsAsync([message]);
            this.logger.log(`Notification sent: ${ticket[0].id}`);
        }
        catch (error) {
            this.logger.error(`Failed to send notification: ${error.message}`);
        }
    }
    async getUsersInterestedInCategory(categoryId) {
        return this.prisma.user.findMany({
            where: {
                preferences: {
                    path: ['interestedCategories'],
                    array_contains: categoryId,
                },
            },
        });
    }
    async getNearbyOffers(latitude, longitude, radius) {
        return this.prisma.$queryRaw `
      SELECT o.*, m.name as merchant_name, m.latitude, m.longitude
      FROM "Offer" o
      JOIN "Merchant" m ON o."merchantId" = m.id
      WHERE ST_DWithin(
        ST_Point(m.longitude, m.latitude),
        ST_Point(${longitude}, ${latitude}),
        ${radius * 1000}
      )
      AND o.status = 'active'
      AND o."expiresAt" > NOW()
      ORDER BY ST_Distance(
        ST_Point(m.longitude, m.latitude),
        ST_Point(${longitude}, ${latitude})
      )
      LIMIT 5
    `;
    }
    async getUsersInArea(latitude, longitude, radius) {
        return this.prisma.user.findMany({
            where: {
                latitude: {
                    gte: latitude - (radius / 111),
                    lte: latitude + (radius / 111),
                },
                longitude: {
                    gte: longitude - (radius / 111),
                    lte: longitude + (radius / 111),
                },
                notificationToken: { not: null },
            },
        });
    }
    getLocalizedTitle(type, locale) {
        const titles = {
            en: {
                deal: 'Hot Deal Available!',
                order: 'Order Update',
                location: 'Deals Near You',
                loyalty: 'Loyalty Reward',
            },
            ar: {
                deal: 'عرض ساخن متاح!',
                order: 'تحديث الطلب',
                location: 'عروض قريبة منك',
                loyalty: 'مكافأة الولاء',
            },
        };
        return titles[locale]?.[type] || titles.en[type];
    }
    getLocalizedBody(type, locale, data) {
        const bodies = {
            en: {
                deal: `${data.title} - ${data.discountPercentage}% off!`,
                order: `Your order #${data.orderId} is ${data.status}`,
                location: `${data.count} deals available near you!`,
                loyalty: `You earned ${data.points} loyalty points!`,
            },
            ar: {
                deal: `${data.title} - خصم ${data.discountPercentage}%!`,
                order: `طلبك رقم ${data.orderId} ${data.status}`,
                location: `${data.count} عرض متاح بالقرب منك!`,
                loyalty: `لقد ربحت ${data.points} نقطة ولاء!`,
            },
        };
        return bodies[locale]?.[type] || bodies.en[type];
    }
};
exports.NotificationsService = NotificationsService;
exports.NotificationsService = NotificationsService = NotificationsService_1 = __decorate([
    (0, common_1.Injectable)(),
    __param(1, (0, bull_1.InjectQueue)('notifications')),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService, Object])
], NotificationsService);
//# sourceMappingURL=notifications.service.js.map
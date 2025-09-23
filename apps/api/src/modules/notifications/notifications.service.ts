import { Injectable, Logger } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { InjectQueue } from '@nestjs/bull';
import { Queue } from 'bull';
import * as Expo from 'expo-server-sdk';

@Injectable()
export class NotificationsService {
  private readonly logger = new Logger(NotificationsService.name);
  private expo = new Expo();

  constructor(
    private prisma: PrismaService,
    @InjectQueue('notifications') private notificationQueue: Queue,
  ) {}

  async registerToken(userId: string, token: string): Promise<void> {
    await this.prisma.user.update({
      where: { id: userId },
      data: { notificationToken: token },
    });
  }

  async sendDealAlert(offerId: string, targetUsers?: string[]): Promise<void> {
    const offer = await this.prisma.offer.findUnique({
      where: { id: offerId },
      include: { merchant: true },
    });

    if (!offer) return;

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

  async sendOrderUpdate(orderId: string, status: string): Promise<void> {
    const order = await this.prisma.order.findUnique({
      where: { id: orderId },
      include: { user: true },
    });

    if (!order || !order.user.notificationToken) return;

    await this.notificationQueue.add('order-update', {
      userId: order.userId,
      token: order.user.notificationToken,
      orderId,
      title: this.getLocalizedTitle('order', order.user.locale),
      body: this.getLocalizedBody('order', order.user.locale, { status, orderId }),
      data: { type: 'order', orderId, status },
    });
  }

  async sendLocationBasedNotifications(
    latitude: number,
    longitude: number,
    radius: number = 5
  ): Promise<void> {
    const nearbyOffers = await this.getNearbyOffers(latitude, longitude, radius);
    
    if (nearbyOffers.length === 0) return;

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

  async sendLoyaltyReward(userId: string, rewardData: any): Promise<void> {
    const user = await this.prisma.user.findUnique({
      where: { id: userId },
    });

    if (!user || !user.notificationToken) return;

    await this.notificationQueue.add('loyalty-reward', {
      userId: user.id,
      token: user.notificationToken,
      title: this.getLocalizedTitle('loyalty', user.locale),
      body: this.getLocalizedBody('loyalty', user.locale, rewardData),
      data: { type: 'loyalty', ...rewardData },
    });
  }

  async processNotification(job: any): Promise<void> {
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
    } catch (error) {
      this.logger.error(`Failed to send notification: ${error.message}`);
    }
  }

  private async getUsersInterestedInCategory(categoryId: string): Promise<any[]> {
    return this.prisma.user.findMany({
      where: {
        preferences: {
          path: ['interestedCategories'],
          array_contains: categoryId,
        },
      },
    });
  }

  private async getNearbyOffers(
    latitude: number,
    longitude: number,
    radius: number
  ): Promise<any[]> {
    return this.prisma.$queryRaw`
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

  private async getUsersInArea(
    latitude: number,
    longitude: number,
    radius: number
  ): Promise<any[]> {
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

  private getLocalizedTitle(type: string, locale: string): string {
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

  private getLocalizedBody(type: string, locale: string, data: any): string {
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
}



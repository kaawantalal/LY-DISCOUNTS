import { PrismaService } from '../prisma/prisma.service';
import { Queue } from 'bull';
export declare class NotificationsService {
    private prisma;
    private notificationQueue;
    private readonly logger;
    private expo;
    constructor(prisma: PrismaService, notificationQueue: Queue);
    registerToken(userId: string, token: string): Promise<void>;
    sendDealAlert(offerId: string, targetUsers?: string[]): Promise<void>;
    sendOrderUpdate(orderId: string, status: string): Promise<void>;
    sendLocationBasedNotifications(latitude: number, longitude: number, radius?: number): Promise<void>;
    sendLoyaltyReward(userId: string, rewardData: any): Promise<void>;
    processNotification(job: any): Promise<void>;
    private getUsersInterestedInCategory;
    private getNearbyOffers;
    private getUsersInArea;
    private getLocalizedTitle;
    private getLocalizedBody;
}
//# sourceMappingURL=notifications.service.d.ts.map
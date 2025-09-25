import { NotificationsService } from './notifications.service';
import { RegisterTokenDto, SendLocationNotificationDto } from './dto/notification.dto';
export declare class NotificationsController {
    private readonly notificationsService;
    constructor(notificationsService: NotificationsService);
    registerToken(registerTokenDto: RegisterTokenDto, req: any): Promise<{
        message: string;
    }>;
    sendDealAlert(body: {
        offerId: string;
        targetUsers?: string[];
    }): Promise<{
        message: string;
    }>;
    sendOrderUpdate(body: {
        orderId: string;
        status: string;
    }): Promise<{
        message: string;
    }>;
    sendLocationNotifications(dto: SendLocationNotificationDto): Promise<{
        message: string;
    }>;
    sendLoyaltyReward(body: {
        userId: string;
        rewardData: any;
    }): Promise<{
        message: string;
    }>;
}
//# sourceMappingURL=notifications.controller.d.ts.map
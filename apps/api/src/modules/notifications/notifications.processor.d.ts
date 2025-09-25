import { Job } from 'bull';
import { NotificationsService } from './notifications.service';
export declare class NotificationsProcessor {
    private notificationsService;
    constructor(notificationsService: NotificationsService);
    handleDealAlert(job: Job): Promise<void>;
    handleOrderUpdate(job: Job): Promise<void>;
    handleLocationAlert(job: Job): Promise<void>;
    handleLoyaltyReward(job: Job): Promise<void>;
}
//# sourceMappingURL=notifications.processor.d.ts.map
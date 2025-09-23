import { Process, Processor } from '@nestjs/bull';
import { Job } from 'bull';
import { NotificationsService } from './notifications.service';

@Processor('notifications')
export class NotificationsProcessor {
  constructor(private notificationsService: NotificationsService) {}

  @Process('deal-alert')
  async handleDealAlert(job: Job): Promise<void> {
    await this.notificationsService.processNotification(job);
  }

  @Process('order-update')
  async handleOrderUpdate(job: Job): Promise<void> {
    await this.notificationsService.processNotification(job);
  }

  @Process('location-alert')
  async handleLocationAlert(job: Job): Promise<void> {
    await this.notificationsService.processNotification(job);
  }

  @Process('loyalty-reward')
  async handleLoyaltyReward(job: Job): Promise<void> {
    await this.notificationsService.processNotification(job);
  }
}



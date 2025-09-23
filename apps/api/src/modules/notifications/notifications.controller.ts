import {
  Controller,
  Post,
  Body,
  UseGuards,
  Request,
  Get,
  Query,
} from '@nestjs/common';
import { NotificationsService } from './notifications.service';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { RegisterTokenDto, SendLocationNotificationDto } from './dto/notification.dto';

@Controller('notifications')
export class NotificationsController {
  constructor(private readonly notificationsService: NotificationsService) {}

  @Post('register-token')
  @UseGuards(JwtAuthGuard)
  async registerToken(@Body() registerTokenDto: RegisterTokenDto, @Request() req) {
    await this.notificationsService.registerToken(req.user.id, registerTokenDto.token);
    return { message: 'Token registered successfully' };
  }

  @Post('send-deal-alert')
  @UseGuards(JwtAuthGuard)
  async sendDealAlert(@Body() body: { offerId: string; targetUsers?: string[] }) {
    await this.notificationsService.sendDealAlert(body.offerId, body.targetUsers);
    return { message: 'Deal alert sent' };
  }

  @Post('send-order-update')
  @UseGuards(JwtAuthGuard)
  async sendOrderUpdate(@Body() body: { orderId: string; status: string }) {
    await this.notificationsService.sendOrderUpdate(body.orderId, body.status);
    return { message: 'Order update sent' };
  }

  @Post('send-location-notifications')
  @UseGuards(JwtAuthGuard)
  async sendLocationNotifications(@Body() dto: SendLocationNotificationDto) {
    await this.notificationsService.sendLocationBasedNotifications(
      dto.latitude,
      dto.longitude,
      dto.radius,
    );
    return { message: 'Location notifications sent' };
  }

  @Post('send-loyalty-reward')
  @UseGuards(JwtAuthGuard)
  async sendLoyaltyReward(@Body() body: { userId: string; rewardData: any }) {
    await this.notificationsService.sendLoyaltyReward(body.userId, body.rewardData);
    return { message: 'Loyalty reward sent' };
  }
}



import {
  Controller,
  Post,
  Body,
  UseGuards,
  Request,
  Get,
} from '@nestjs/common';
import { SecurityService } from './security.service';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../auth/guards/roles.guard';
import { Roles } from '../auth/decorators/roles.decorator';

@Controller('security')
export class SecurityController {
  constructor(private readonly securityService: SecurityService) {}

  @Post('check')
  @UseGuards(JwtAuthGuard)
  async performSecurityCheck(@Body() body: { action: string; data: any }, @Request() req) {
    return this.securityService.performSecurityCheck(req.user.id, body.action, body.data);
  }

  @Post('check-order')
  @UseGuards(JwtAuthGuard)
  async performOrderSecurityCheck(@Body() orderData: any, @Request() req) {
    return this.securityService.performOrderSecurityCheck(req.user.id, orderData);
  }

  @Post('check-payment')
  @UseGuards(JwtAuthGuard)
  async performPaymentSecurityCheck(@Body() paymentData: any, @Request() req) {
    return this.securityService.performPaymentSecurityCheck(req.user.id, paymentData);
  }

  @Get('fraud-score')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('admin')
  async getFraudScore(@Request() req) {
    const fraudDetectionService = this.securityService['fraudDetectionService'];
    const score = await fraudDetectionService.getFraudScore(req.user.id);
    return { fraudScore: score };
  }
}



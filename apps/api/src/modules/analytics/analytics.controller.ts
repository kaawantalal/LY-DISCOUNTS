import {
  Controller,
  Get,
  UseGuards,
  Request,
  Query,
  Param,
} from '@nestjs/common';
import { AnalyticsService } from './analytics.service';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../auth/guards/roles.guard';
import { Roles } from '../auth/decorators/roles.decorator';

@Controller('analytics')
export class AnalyticsController {
  constructor(private readonly analyticsService: AnalyticsService) {}

  @Get('user')
  @UseGuards(JwtAuthGuard)
  async getUserAnalytics(@Request() req) {
    return this.analyticsService.getUserAnalytics(req.user.id);
  }

  @Get('merchant')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('merchant')
  async getMerchantAnalytics(@Request() req, @Query('period') period: string = '30d') {
    return this.analyticsService.getMerchantAnalytics(req.user.id, period);
  }

  @Get('merchant/:merchantId')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('admin')
  async getMerchantAnalyticsById(
    @Param('merchantId') merchantId: string,
    @Query('period') period: string = '30d',
  ) {
    return this.analyticsService.getMerchantAnalytics(merchantId, period);
  }

  @Get('system')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('admin')
  async getSystemAnalytics(@Query('period') period: string = '30d') {
    return this.analyticsService.getSystemAnalytics(period);
  }
}





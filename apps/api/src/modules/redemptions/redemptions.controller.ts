import {
  Controller,
  Post,
  Get,
  Body,
  Param,
  UseGuards,
  Request,
  Query,
} from '@nestjs/common';
import { RedemptionsService } from './redemptions.service';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../auth/guards/roles.guard';
import { Roles } from '../auth/decorators/roles.decorator';
import { CreateRedemptionDto, ScanRedemptionDto, ConfirmRedemptionDto, ManualRedemptionDto } from './dto/redemption.dto';

@Controller('redemptions')
export class RedemptionsController {
  constructor(private readonly redemptionsService: RedemptionsService) {}

  @Post('offers/:offerId/redeem')
  @UseGuards(JwtAuthGuard)
  async createRedemption(
    @Param('offerId') offerId: string,
    @Body() createRedemptionDto: CreateRedemptionDto,
    @Request() req,
  ) {
    createRedemptionDto.offerId = offerId;
    return this.redemptionsService.createRedemption(req.user.id, createRedemptionDto);
  }

  @Post('scan')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('merchant_cashier', 'merchant_manager', 'admin')
  async scanRedemption(
    @Body() scanRedemptionDto: ScanRedemptionDto,
    @Request() req,
  ) {
    return this.redemptionsService.scanRedemption(req.user.id, scanRedemptionDto);
  }

  @Post('confirm')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('merchant_cashier', 'merchant_manager', 'admin')
  async confirmRedemption(
    @Body() confirmRedemptionDto: ConfirmRedemptionDto,
    @Request() req,
  ) {
    return this.redemptionsService.confirmRedemption(req.user.id, confirmRedemptionDto);
  }

  @Post('redeem-code')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('merchant_cashier', 'merchant_manager', 'admin')
  async redeemByCode(
    @Body() manualRedemptionDto: ManualRedemptionDto,
    @Request() req,
  ) {
    return this.redemptionsService.redeemByCode(req.user.id, manualRedemptionDto);
  }

  @Get('my-redemptions')
  @UseGuards(JwtAuthGuard)
  async getUserRedemptions(
    @Query('page') page: number = 1,
    @Query('limit') limit: number = 20,
    @Request() req,
  ) {
    return this.redemptionsService.getUserRedemptions(req.user.id, page, limit);
  }

  @Get('merchant')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('merchant_manager', 'admin')
  async getMerchantRedemptions(
    @Query('page') page: number = 1,
    @Query('limit') limit: number = 20,
    @Request() req,
  ) {
    // Get merchant ID from user's merchant association
    const merchantUser = await this.prisma.merchantUser.findFirst({
      where: { userId: req.user.id },
    });

    if (!merchantUser) {
      throw new ForbiddenException('User is not associated with any merchant');
    }

    return this.redemptionsService.getMerchantRedemptions(merchantUser.merchantId, page, limit);
  }
}

import {
  Controller,
  Post,
  Get,
  Body,
  Param,
  UseGuards,
  Headers,
  RawBodyRequest,
  Req,
} from '@nestjs/common';
import { FulfillmentService } from './fulfillment.service';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../auth/guards/roles.guard';
import { Roles } from '../auth/decorators/roles.decorator';
import { WebhookSignatureGuard } from '../security/webhook-signature.guard';
import { CreateFulfillmentDto, UpdateFulfillmentStatusDto } from './dto/fulfillment.dto';

@Controller('fulfillment')
export class FulfillmentController {
  constructor(private readonly fulfillmentService: FulfillmentService) {}

  @Post('orders/:orderId/fulfillment')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('merchant', 'admin')
  async createFulfillment(
    @Param('orderId') orderId: string,
    @Body() createFulfillmentDto: CreateFulfillmentDto,
  ) {
    createFulfillmentDto.orderId = orderId;
    return this.fulfillmentService.createFulfillment(createFulfillmentDto);
  }

  @Post('webhooks/presto')
  @UseGuards(WebhookSignatureGuard)
  async handlePrestoWebhook(
    @Req() req: RawBodyRequest<Request>,
    @Headers('x-presto-signature') signature: string,
  ) {
    return this.fulfillmentService.handleWebhook(req.rawBody, signature);
  }

  @Get('orders/:orderId/tracking')
  @UseGuards(JwtAuthGuard)
  async getTracking(@Param('orderId') orderId: string) {
    return this.fulfillmentService.getTracking(orderId);
  }

  @Post('fulfillments/:id/status')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('merchant', 'admin')
  async updateFulfillmentStatus(
    @Param('id') id: string,
    @Body() updateFulfillmentStatusDto: UpdateFulfillmentStatusDto,
  ) {
    return this.fulfillmentService.updateFulfillmentStatus(id, updateFulfillmentStatusDto);
  }
}

import {
  Controller,
  Post,
  Get,
  Body,
  Param,
  UseGuards,
  Request,
  Headers,
  RawBodyRequest,
  Req,
} from '@nestjs/common';
import { PaymentsService } from './payments.service';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../auth/guards/roles.guard';
import { Roles } from '../auth/decorators/roles.decorator';
import { WebhookSignatureGuard } from '../security/webhook-signature.guard';
import { CreatePaymentIntentDto, RefundPaymentDto } from './dto/payment.dto';

@Controller('payments')
export class PaymentsController {
  constructor(private readonly paymentsService: PaymentsService) {}

  @Post('orders/:orderId/payment-intent')
  @UseGuards(JwtAuthGuard)
  async createPaymentIntent(
    @Param('orderId') orderId: string,
    @Body() createPaymentIntentDto: CreatePaymentIntentDto,
  ) {
    createPaymentIntentDto.orderId = orderId;
    return this.paymentsService.createPaymentIntent(createPaymentIntentDto);
  }

  @Post('webhooks/stripe')
  @UseGuards(WebhookSignatureGuard)
  async handleStripeWebhook(
    @Req() req: RawBodyRequest<Request>,
    @Headers('stripe-signature') signature: string,
  ) {
    return this.paymentsService.handleWebhook(req.rawBody, signature);
  }

  @Post('refund')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('admin', 'merchant')
  async refundPayment(@Body() refundPaymentDto: RefundPaymentDto) {
    return this.paymentsService.refundPayment(refundPaymentDto);
  }

  @Get(':id')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('admin', 'merchant')
  async getPayment(@Param('id') id: string) {
    return this.paymentsService.getPayment(id);
  }
}

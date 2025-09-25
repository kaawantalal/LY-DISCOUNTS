import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreatePaymentIntentDto, RefundPaymentDto } from './dto/payment.dto';
import { PaymentProvider, PaymentStatus, OrderStatus } from '@prisma/client';
import Stripe from 'stripe';

@Injectable()
export class PaymentsService {
  private stripe: Stripe;

  constructor(private prisma: PrismaService) {
    this.stripe = new Stripe(process.env.STRIPE_SECRET_KEY, {
      apiVersion: '2023-10-16',
    });
  }

  async createPaymentIntent(createPaymentIntentDto: CreatePaymentIntentDto) {
    const { orderId, provider = PaymentProvider.STRIPE } = createPaymentIntentDto;

    // Get order details
    const order = await this.prisma.order.findUnique({
      where: { id: orderId },
      include: {
        user: true,
        merchant: true,
      },
    });

    if (!order) {
      throw new NotFoundException('Order not found');
    }

    if (order.status !== OrderStatus.PENDING) {
      throw new BadRequestException('Order is not in pending status');
    }

    // Check if payment already exists
    const existingPayment = await this.prisma.payment.findFirst({
      where: { orderId, status: PaymentStatus.PENDING },
    });

    if (existingPayment) {
      return {
        paymentId: existingPayment.id,
        clientSecret: existingPayment.metadata?.clientSecret,
        amount: existingPayment.amount,
        currency: existingPayment.currency,
      };
    }

    // Create Stripe payment intent
    const paymentIntent = await this.stripe.paymentIntents.create({
      amount: Math.round(order.total.toNumber() * 100), // Convert to cents
      currency: order.currency.toLowerCase(),
      metadata: {
        orderId: order.id,
        userId: order.userId,
        merchantId: order.merchantId,
      },
      automatic_payment_methods: {
        enabled: true,
      },
    });

    // Save payment record
    const payment = await this.prisma.payment.create({
      data: {
        orderId: order.id,
        provider: PaymentProvider.STRIPE,
        providerId: paymentIntent.id,
        status: PaymentStatus.PENDING,
        amount: order.total,
        currency: order.currency,
        metadata: {
          clientSecret: paymentIntent.client_secret,
          paymentIntentId: paymentIntent.id,
        },
      },
    });

    return {
      paymentId: payment.id,
      clientSecret: paymentIntent.client_secret,
      amount: payment.amount,
      currency: payment.currency,
    };
  }

  async handleWebhook(payload: any, signature: string) {
    const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET;
    
    let event: Stripe.Event;
    
    try {
      event = this.stripe.webhooks.constructEvent(payload, signature, webhookSecret);
    } catch (err) {
      throw new BadRequestException(`Webhook signature verification failed: ${err.message}`);
    }

    switch (event.type) {
      case 'payment_intent.succeeded':
        await this.handlePaymentSucceeded(event.data.object as Stripe.PaymentIntent);
        break;
      case 'payment_intent.payment_failed':
        await this.handlePaymentFailed(event.data.object as Stripe.PaymentIntent);
        break;
      default:
        console.log(`Unhandled event type ${event.type}`);
    }

    return { received: true };
  }

  private async handlePaymentSucceeded(paymentIntent: Stripe.PaymentIntent) {
    const payment = await this.prisma.payment.findFirst({
      where: { providerId: paymentIntent.id },
      include: { order: true },
    });

    if (!payment) {
      console.error(`Payment not found for Stripe payment intent: ${paymentIntent.id}`);
      return;
    }

    // Update payment status
    await this.prisma.payment.update({
      where: { id: payment.id },
      data: {
        status: PaymentStatus.COMPLETED,
        completedAt: new Date(),
        metadata: {
          ...payment.metadata,
          stripePaymentIntent: paymentIntent,
        },
      },
    });

    // Update order status
    await this.prisma.order.update({
      where: { id: payment.orderId },
      data: {
        status: OrderStatus.PAID,
        paidAt: new Date(),
      },
    });
  }

  private async handlePaymentFailed(paymentIntent: Stripe.PaymentIntent) {
    const payment = await this.prisma.payment.findFirst({
      where: { providerId: paymentIntent.id },
    });

    if (!payment) {
      console.error(`Payment not found for Stripe payment intent: ${paymentIntent.id}`);
      return;
    }

    // Update payment status
    await this.prisma.payment.update({
      where: { id: payment.id },
      data: {
        status: PaymentStatus.FAILED,
        failedAt: new Date(),
        metadata: {
          ...payment.metadata,
          stripePaymentIntent: paymentIntent,
          failureReason: paymentIntent.last_payment_error?.message,
        },
      },
    });
  }

  async refundPayment(refundPaymentDto: RefundPaymentDto) {
    const { paymentId, amount, reason } = refundPaymentDto;

    const payment = await this.prisma.payment.findUnique({
      where: { id: paymentId },
      include: { order: true },
    });

    if (!payment) {
      throw new NotFoundException('Payment not found');
    }

    if (payment.status !== PaymentStatus.COMPLETED) {
      throw new BadRequestException('Payment is not completed');
    }

    const refundAmount = amount ? Math.round(amount * 100) : undefined;

    // Create Stripe refund
    const refund = await this.stripe.refunds.create({
      payment_intent: payment.providerId,
      amount: refundAmount,
      reason: reason ? 'requested_by_customer' : undefined,
      metadata: {
        paymentId: payment.id,
        orderId: payment.orderId,
      },
    });

    // Update payment status
    await this.prisma.payment.update({
      where: { id: payment.id },
      data: {
        status: PaymentStatus.REFUNDED,
        metadata: {
          ...payment.metadata,
          refund: refund,
        },
      },
    });

    // Update order status
    await this.prisma.order.update({
      where: { id: payment.orderId },
      data: {
        status: OrderStatus.REFUNDED,
      },
    });

    return {
      refundId: refund.id,
      amount: refund.amount / 100,
      status: refund.status,
    };
  }

  async getPayment(paymentId: string) {
    const payment = await this.prisma.payment.findUnique({
      where: { id: paymentId },
      include: {
        order: {
          include: {
            user: true,
            merchant: true,
          },
        },
      },
    });

    if (!payment) {
      throw new NotFoundException('Payment not found');
    }

    return payment;
  }
}

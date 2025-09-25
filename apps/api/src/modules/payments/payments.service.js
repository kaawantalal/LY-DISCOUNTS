"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.PaymentsService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../prisma/prisma.service");
const client_1 = require("@prisma/client");
const stripe_1 = __importDefault(require("stripe"));
let PaymentsService = class PaymentsService {
    prisma;
    stripe;
    constructor(prisma) {
        this.prisma = prisma;
        this.stripe = new stripe_1.default(process.env.STRIPE_SECRET_KEY, {
            apiVersion: '2023-10-16',
        });
    }
    async createPaymentIntent(createPaymentIntentDto) {
        const { orderId, provider = client_1.PaymentProvider.STRIPE } = createPaymentIntentDto;
        // Get order details
        const order = await this.prisma.order.findUnique({
            where: { id: orderId },
            include: {
                user: true,
                merchant: true,
            },
        });
        if (!order) {
            throw new common_1.NotFoundException('Order not found');
        }
        if (order.status !== client_1.OrderStatus.PENDING) {
            throw new common_1.BadRequestException('Order is not in pending status');
        }
        // Check if payment already exists
        const existingPayment = await this.prisma.payment.findFirst({
            where: { orderId, status: client_1.PaymentStatus.PENDING },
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
                provider: client_1.PaymentProvider.STRIPE,
                providerId: paymentIntent.id,
                status: client_1.PaymentStatus.PENDING,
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
    async handleWebhook(payload, signature) {
        const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET;
        let event;
        try {
            event = this.stripe.webhooks.constructEvent(payload, signature, webhookSecret);
        }
        catch (err) {
            throw new common_1.BadRequestException(`Webhook signature verification failed: ${err.message}`);
        }
        switch (event.type) {
            case 'payment_intent.succeeded':
                await this.handlePaymentSucceeded(event.data.object);
                break;
            case 'payment_intent.payment_failed':
                await this.handlePaymentFailed(event.data.object);
                break;
            default:
                console.log(`Unhandled event type ${event.type}`);
        }
        return { received: true };
    }
    async handlePaymentSucceeded(paymentIntent) {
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
                status: client_1.PaymentStatus.COMPLETED,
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
                status: client_1.OrderStatus.PAID,
                paidAt: new Date(),
            },
        });
    }
    async handlePaymentFailed(paymentIntent) {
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
                status: client_1.PaymentStatus.FAILED,
                failedAt: new Date(),
                metadata: {
                    ...payment.metadata,
                    stripePaymentIntent: paymentIntent,
                    failureReason: paymentIntent.last_payment_error?.message,
                },
            },
        });
    }
    async refundPayment(refundPaymentDto) {
        const { paymentId, amount, reason } = refundPaymentDto;
        const payment = await this.prisma.payment.findUnique({
            where: { id: paymentId },
            include: { order: true },
        });
        if (!payment) {
            throw new common_1.NotFoundException('Payment not found');
        }
        if (payment.status !== client_1.PaymentStatus.COMPLETED) {
            throw new common_1.BadRequestException('Payment is not completed');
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
                status: client_1.PaymentStatus.REFUNDED,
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
                status: client_1.OrderStatus.REFUNDED,
            },
        });
        return {
            refundId: refund.id,
            amount: refund.amount / 100,
            status: refund.status,
        };
    }
    async getPayment(paymentId) {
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
            throw new common_1.NotFoundException('Payment not found');
        }
        return payment;
    }
};
exports.PaymentsService = PaymentsService;
exports.PaymentsService = PaymentsService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], PaymentsService);
//# sourceMappingURL=payments.service.js.map
import { Request, RawBodyRequest } from '@nestjs/common';
import { PaymentsService } from './payments.service';
import { CreatePaymentIntentDto, RefundPaymentDto } from './dto/payment.dto';
export declare class PaymentsController {
    private readonly paymentsService;
    constructor(paymentsService: PaymentsService);
    createPaymentIntent(orderId: string, createPaymentIntentDto: CreatePaymentIntentDto): Promise<{
        paymentId: string;
        clientSecret: any;
        amount: import("@prisma/client/runtime/library").Decimal;
        currency: string;
    }>;
    handleStripeWebhook(req: RawBodyRequest<Request>, signature: string): Promise<{
        received: boolean;
    }>;
    refundPayment(refundPaymentDto: RefundPaymentDto): Promise<{
        refundId: any;
        amount: number;
        status: any;
    }>;
    getPayment(id: string): Promise<{
        order: {
            user: {
                phoneE164: string;
                id: string;
                email: string | null;
                locale: string;
                role: import("@prisma/client").$Enums.UserRole;
                deviceHash: string;
                createdAt: Date;
                updatedAt: Date;
            };
            merchant: {
                id: string;
                createdAt: Date;
                updatedAt: Date;
                name: string;
                status: import("@prisma/client").$Enums.MerchantStatus;
                slug: string;
                logoUrl: string | null;
            };
        } & {
            id: string;
            createdAt: Date;
            updatedAt: Date;
            merchantId: string;
            status: import("@prisma/client").$Enums.OrderStatus;
            fulfillment: import("@prisma/client/runtime/library").JsonValue;
            items: import("@prisma/client/runtime/library").JsonValue;
            subtotal: import("@prisma/client/runtime/library").Decimal;
            tax: import("@prisma/client/runtime/library").Decimal;
            total: import("@prisma/client/runtime/library").Decimal;
            currency: string;
            paidAt: Date | null;
            cancelledAt: Date | null;
            userId: string;
        };
    } & {
        id: string;
        createdAt: Date;
        updatedAt: Date;
        status: import("@prisma/client").$Enums.PaymentStatus;
        currency: string;
        orderId: string;
        provider: import("@prisma/client").$Enums.PaymentProvider;
        providerId: string;
        amount: import("@prisma/client/runtime/library").Decimal;
        metadata: import("@prisma/client/runtime/library").JsonValue | null;
        completedAt: Date | null;
        failedAt: Date | null;
    }>;
}
//# sourceMappingURL=payments.controller.d.ts.map
import { PaymentProvider, PaymentStatus } from '@prisma/client';
export declare class CreatePaymentIntentDto {
    orderId: string;
    provider?: PaymentProvider;
}
export declare class WebhookPaymentDto {
    id: string;
    object: string;
    status: PaymentStatus;
    amount: number;
    currency: string;
    metadata?: any;
}
export declare class RefundPaymentDto {
    paymentId: string;
    amount?: number;
    reason?: string;
}
//# sourceMappingURL=payment.dto.d.ts.map
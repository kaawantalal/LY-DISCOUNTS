import { ApiClient } from './client';
import { CreatePaymentIntentRequest, PaymentIntentResponse, Payment, ApiResponse } from './types';
export declare class PaymentsClient {
    private client;
    constructor(client: ApiClient);
    createPaymentIntent(data: CreatePaymentIntentRequest): Promise<PaymentIntentResponse>;
    getPayment(paymentId: string): Promise<Payment>;
    refundPayment(paymentId: string, amount?: number, reason?: string): Promise<ApiResponse<any>>;
}
//# sourceMappingURL=payments.d.ts.map
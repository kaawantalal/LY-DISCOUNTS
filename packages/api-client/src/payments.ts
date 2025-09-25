import { ApiClient } from './client';
import {
  CreatePaymentIntentRequest,
  PaymentIntentResponse,
  Payment,
  ApiResponse,
} from './types';

export class PaymentsClient {
  constructor(private client: ApiClient) {}

  async createPaymentIntent(data: CreatePaymentIntentRequest): Promise<PaymentIntentResponse> {
    return this.client.post<PaymentIntentResponse>(`/payments/orders/${data.orderId}/payment-intent`, data);
  }

  async getPayment(paymentId: string): Promise<Payment> {
    return this.client.get<Payment>(`/payments/${paymentId}`);
  }

  async refundPayment(paymentId: string, amount?: number, reason?: string): Promise<ApiResponse<any>> {
    return this.client.post<ApiResponse<any>>('/payments/refund', {
      paymentId,
      amount,
      reason,
    });
  }
}

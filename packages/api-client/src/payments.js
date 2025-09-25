"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.PaymentsClient = void 0;
class PaymentsClient {
    client;
    constructor(client) {
        this.client = client;
    }
    async createPaymentIntent(data) {
        return this.client.post(`/payments/orders/${data.orderId}/payment-intent`, data);
    }
    async getPayment(paymentId) {
        return this.client.get(`/payments/${paymentId}`);
    }
    async refundPayment(paymentId, amount, reason) {
        return this.client.post('/payments/refund', {
            paymentId,
            amount,
            reason,
        });
    }
}
exports.PaymentsClient = PaymentsClient;
//# sourceMappingURL=payments.js.map
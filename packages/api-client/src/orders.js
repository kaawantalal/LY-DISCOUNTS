"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.OrdersClient = void 0;
class OrdersClient {
    client;
    constructor(client) {
        this.client = client;
    }
    async createOrder(data) {
        return this.client.post('/orders', data);
    }
    async getOrder(orderId) {
        return this.client.get(`/orders/${orderId}`);
    }
    async getUserOrders(page = 1, limit = 20) {
        return this.client.get('/orders', {
            params: { page, limit },
        });
    }
    async cancelOrder(orderId, reason) {
        return this.client.patch(`/orders/${orderId}/cancel`, { reason });
    }
    // Admin/Merchant methods
    async getAllOrders(status, page = 1, limit = 20) {
        return this.client.get('/orders/admin/all', {
            params: { status, page, limit },
        });
    }
}
exports.OrdersClient = OrdersClient;
//# sourceMappingURL=orders.js.map
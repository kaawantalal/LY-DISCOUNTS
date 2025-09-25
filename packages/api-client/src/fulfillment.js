"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.FulfillmentClient = void 0;
class FulfillmentClient {
    client;
    constructor(client) {
        this.client = client;
    }
    async createFulfillment(data) {
        return this.client.post(`/fulfillment/orders/${data.orderId}/fulfillment`, data);
    }
    async getTracking(orderId) {
        return this.client.get(`/fulfillment/orders/${orderId}/tracking`);
    }
    async updateFulfillmentStatus(fulfillmentId, status, trackingId, eta, metadata) {
        return this.client.post(`/fulfillment/fulfillments/${fulfillmentId}/status`, {
            status,
            trackingId,
            eta,
            metadata,
        });
    }
}
exports.FulfillmentClient = FulfillmentClient;
//# sourceMappingURL=fulfillment.js.map
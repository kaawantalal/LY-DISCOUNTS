"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.RedemptionsClient = void 0;
class RedemptionsClient {
    client;
    constructor(client) {
        this.client = client;
    }
    async createRedemption(offerId, data) {
        return this.client.post(`/redemptions/offers/${offerId}/redeem`, data);
    }
    async scanRedemption(data) {
        return this.client.post('/redemptions/scan', data);
    }
    async confirmRedemption(data) {
        return this.client.post('/redemptions/confirm', data);
    }
    async redeemByCode(data) {
        return this.client.post('/redemptions/redeem-code', data);
    }
    async getUserRedemptions(page = 1, limit = 20) {
        return this.client.get('/redemptions/my-redemptions', {
            params: { page, limit },
        });
    }
    async getMerchantRedemptions(page = 1, limit = 20) {
        return this.client.get('/redemptions/merchant', {
            params: { page, limit },
        });
    }
}
exports.RedemptionsClient = RedemptionsClient;
//# sourceMappingURL=redemptions.js.map
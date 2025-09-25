"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.LyDiscountsApiClient = void 0;
exports.createApiClient = createApiClient;
const client_1 = require("./client");
const orders_1 = require("./orders");
const payments_1 = require("./payments");
const fulfillment_1 = require("./fulfillment");
const redemptions_1 = require("./redemptions");
class LyDiscountsApiClient {
    orders;
    payments;
    fulfillment;
    redemptions;
    constructor(config) {
        const client = new client_1.ApiClient(config);
        this.orders = new orders_1.OrdersClient(client);
        this.payments = new payments_1.PaymentsClient(client);
        this.fulfillment = new fulfillment_1.FulfillmentClient(client);
        this.redemptions = new redemptions_1.RedemptionsClient(client);
    }
    setAuthToken(token) {
        // This would need to be implemented to pass the token to all clients
        // For now, we'll rely on the individual client's setAuthToken method
    }
}
exports.LyDiscountsApiClient = LyDiscountsApiClient;
function createApiClient(config) {
    return new LyDiscountsApiClient(config);
}
//# sourceMappingURL=factory.js.map
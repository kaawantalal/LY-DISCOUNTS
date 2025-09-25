import { ApiClientConfig } from './client';
import { OrdersClient } from './orders';
import { PaymentsClient } from './payments';
import { FulfillmentClient } from './fulfillment';
import { RedemptionsClient } from './redemptions';
export declare class LyDiscountsApiClient {
    orders: OrdersClient;
    payments: PaymentsClient;
    fulfillment: FulfillmentClient;
    redemptions: RedemptionsClient;
    constructor(config: ApiClientConfig);
    setAuthToken(token: string): void;
}
export declare function createApiClient(config: ApiClientConfig): LyDiscountsApiClient;
//# sourceMappingURL=factory.d.ts.map
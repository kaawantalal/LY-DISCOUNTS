import { ApiClient, ApiClientConfig } from './client';
import { OrdersClient } from './orders';
import { PaymentsClient } from './payments';
import { FulfillmentClient } from './fulfillment';
import { RedemptionsClient } from './redemptions';

export class LyDiscountsApiClient {
  public orders: OrdersClient;
  public payments: PaymentsClient;
  public fulfillment: FulfillmentClient;
  public redemptions: RedemptionsClient;

  constructor(config: ApiClientConfig) {
    const client = new ApiClient(config);
    
    this.orders = new OrdersClient(client);
    this.payments = new PaymentsClient(client);
    this.fulfillment = new FulfillmentClient(client);
    this.redemptions = new RedemptionsClient(client);
  }

  setAuthToken(token: string): void {
    // This would need to be implemented to pass the token to all clients
    // For now, we'll rely on the individual client's setAuthToken method
  }
}

export function createApiClient(config: ApiClientConfig): LyDiscountsApiClient {
  return new LyDiscountsApiClient(config);
}

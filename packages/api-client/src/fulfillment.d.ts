import { ApiClient } from './client';
import { CreateFulfillmentRequest, FulfillmentResponse, TrackingResponse, FulfillmentRecord } from './types';
export declare class FulfillmentClient {
    private client;
    constructor(client: ApiClient);
    createFulfillment(data: CreateFulfillmentRequest): Promise<FulfillmentResponse>;
    getTracking(orderId: string): Promise<TrackingResponse>;
    updateFulfillmentStatus(fulfillmentId: string, status: string, trackingId?: string, eta?: string, metadata?: any): Promise<FulfillmentRecord>;
}
//# sourceMappingURL=fulfillment.d.ts.map
import { ApiClient } from './client';
import {
  CreateFulfillmentRequest,
  FulfillmentResponse,
  TrackingResponse,
  FulfillmentRecord,
  ApiResponse,
} from './types';

export class FulfillmentClient {
  constructor(private client: ApiClient) {}

  async createFulfillment(data: CreateFulfillmentRequest): Promise<FulfillmentResponse> {
    return this.client.post<FulfillmentResponse>(`/fulfillment/orders/${data.orderId}/fulfillment`, data);
  }

  async getTracking(orderId: string): Promise<TrackingResponse> {
    return this.client.get<TrackingResponse>(`/fulfillment/orders/${orderId}/tracking`);
  }

  async updateFulfillmentStatus(
    fulfillmentId: string,
    status: string,
    trackingId?: string,
    eta?: string,
    metadata?: any
  ): Promise<FulfillmentRecord> {
    return this.client.post<FulfillmentRecord>(`/fulfillment/fulfillments/${fulfillmentId}/status`, {
      status,
      trackingId,
      eta,
      metadata,
    });
  }
}

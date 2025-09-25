import { ApiClient } from './client';
import {
  CreateOrderRequest,
  Order,
  PaginatedResponse,
  ApiResponse,
} from './types';

export class OrdersClient {
  constructor(private client: ApiClient) {}

  async createOrder(data: CreateOrderRequest): Promise<Order> {
    return this.client.post<Order>('/orders', data);
  }

  async getOrder(orderId: string): Promise<Order> {
    return this.client.get<Order>(`/orders/${orderId}`);
  }

  async getUserOrders(page: number = 1, limit: number = 20): Promise<PaginatedResponse<Order>> {
    return this.client.get<PaginatedResponse<Order>>('/orders', {
      params: { page, limit },
    });
  }

  async cancelOrder(orderId: string, reason?: string): Promise<Order> {
    return this.client.patch<Order>(`/orders/${orderId}/cancel`, { reason });
  }

  // Admin/Merchant methods
  async getAllOrders(
    status?: string,
    page: number = 1,
    limit: number = 20
  ): Promise<PaginatedResponse<Order>> {
    return this.client.get<PaginatedResponse<Order>>('/orders/admin/all', {
      params: { status, page, limit },
    });
  }
}

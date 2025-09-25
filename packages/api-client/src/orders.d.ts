import { ApiClient } from './client';
import { CreateOrderRequest, Order, PaginatedResponse } from './types';
export declare class OrdersClient {
    private client;
    constructor(client: ApiClient);
    createOrder(data: CreateOrderRequest): Promise<Order>;
    getOrder(orderId: string): Promise<Order>;
    getUserOrders(page?: number, limit?: number): Promise<PaginatedResponse<Order>>;
    cancelOrder(orderId: string, reason?: string): Promise<Order>;
    getAllOrders(status?: string, page?: number, limit?: number): Promise<PaginatedResponse<Order>>;
}
//# sourceMappingURL=orders.d.ts.map
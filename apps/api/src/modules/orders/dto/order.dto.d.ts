export declare class OrderItemDto {
    offerId: string;
    qty: number;
}
export declare class FulfillmentDto {
    mode: 'delivery' | 'pickup' | 'in_store';
    address?: any;
    storeId?: string;
}
export declare class CreateOrderDto {
    items: OrderItemDto[];
    fulfillment: FulfillmentDto;
}
export declare class CancelOrderDto {
    reason?: string;
}
//# sourceMappingURL=order.dto.d.ts.map
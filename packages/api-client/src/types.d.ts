export interface OrderItem {
    offerId: string;
    qty: number;
    price: number;
    total: number;
}
export interface Fulfillment {
    mode: 'delivery' | 'pickup' | 'in_store';
    address?: any;
    storeId?: string;
}
export interface CreateOrderRequest {
    items: OrderItem[];
    fulfillment: Fulfillment;
}
export interface Order {
    id: string;
    userId: string;
    merchantId: string;
    status: 'PENDING' | 'PAID' | 'PREPARING' | 'OUT_FOR_DELIVERY' | 'DELIVERED' | 'CANCELLED' | 'REFUNDED';
    fulfillment: Fulfillment;
    items: OrderItem[];
    subtotal: number;
    tax: number;
    total: number;
    currency: string;
    createdAt: string;
    updatedAt: string;
    paidAt?: string;
    cancelledAt?: string;
    user?: any;
    merchant?: any;
    payments?: Payment[];
    fulfillments?: FulfillmentRecord[];
}
export interface Payment {
    id: string;
    orderId: string;
    provider: 'STRIPE' | 'PAYPAL' | 'CASH';
    providerId: string;
    status: 'PENDING' | 'PROCESSING' | 'COMPLETED' | 'FAILED' | 'REFUNDED';
    amount: number;
    currency: string;
    metadata?: any;
    createdAt: string;
    updatedAt: string;
    completedAt?: string;
    failedAt?: string;
}
export interface FulfillmentRecord {
    id: string;
    orderId: string;
    provider: 'PRESTO' | 'MANUAL' | 'IN_STORE';
    providerId?: string;
    status: 'PENDING' | 'ACCEPTED' | 'PREPARING' | 'OUT_FOR_DELIVERY' | 'DELIVERED' | 'FAILED' | 'CANCELLED';
    trackingId?: string;
    eta?: string;
    metadata?: any;
    createdAt: string;
    updatedAt: string;
    deliveredAt?: string;
}
export interface CreatePaymentIntentRequest {
    orderId: string;
    provider?: 'STRIPE' | 'PAYPAL' | 'CASH';
}
export interface PaymentIntentResponse {
    paymentId: string;
    clientSecret: string;
    amount: number;
    currency: string;
}
export interface CreateFulfillmentRequest {
    orderId: string;
    provider?: 'PRESTO' | 'MANUAL' | 'IN_STORE';
    metadata?: any;
}
export interface FulfillmentResponse {
    fulfillmentId: string;
    trackingId?: string;
    eta?: string;
    status: string;
}
export interface TrackingResponse {
    orderId: string;
    trackingId?: string;
    status: string;
    eta?: string;
    currentLocation?: any;
    estimatedDelivery?: string;
    updates?: any[];
}
export interface CreateRedemptionRequest {
    offerId: string;
    storeId?: string;
}
export interface RedemptionResponse {
    tokenId: string;
    qrData: string;
    code: string;
    expiresAt: string;
    offer: {
        id: string;
        title: string;
        titleAr: string;
        merchant: {
            name: string;
        };
    };
}
export interface ScanRedemptionRequest {
    tokenId: string;
}
export interface ScanRedemptionResponse {
    tokenId: string;
    code: string;
    user: {
        phoneE164: string;
    };
    offer: {
        id: string;
        title: string;
        titleAr: string;
    };
    store?: {
        name: string;
    };
    expiresAt: string;
    scannedAt: string;
}
export interface ConfirmRedemptionRequest {
    tokenId: string;
}
export interface ConfirmRedemptionResponse {
    tokenId: string;
    status: 'USED';
    usedAt: string;
    offer: {
        id: string;
        title: string;
        titleAr: string;
    };
    user: {
        phoneE164: string;
    };
}
export interface ManualRedemptionRequest {
    code: string;
}
export interface ApiResponse<T> {
    data: T;
    message?: string;
    success: boolean;
}
export interface PaginatedResponse<T> {
    data: T[];
    total: number;
    page: number;
    limit: number;
    totalPages: number;
}
//# sourceMappingURL=types.d.ts.map
import { FulfillmentProvider, FulfillmentStatus } from '@prisma/client';
export declare class CreateFulfillmentDto {
    orderId: string;
    provider?: FulfillmentProvider;
    metadata?: any;
}
export declare class WebhookFulfillmentDto {
    id: string;
    status: string;
    trackingId?: string;
    eta?: string;
    metadata?: any;
}
export declare class UpdateFulfillmentStatusDto {
    status: FulfillmentStatus;
    trackingId?: string;
    eta?: string;
    metadata?: any;
}
//# sourceMappingURL=fulfillment.dto.d.ts.map
import { RawBodyRequest } from '@nestjs/common';
import { FulfillmentService } from './fulfillment.service';
import { CreateFulfillmentDto, UpdateFulfillmentStatusDto } from './dto/fulfillment.dto';
export declare class FulfillmentController {
    private readonly fulfillmentService;
    constructor(fulfillmentService: FulfillmentService);
    createFulfillment(orderId: string, createFulfillmentDto: CreateFulfillmentDto): Promise<{
        fulfillmentId: string;
        trackingId: string | null;
        eta: Date | null;
        status: import("@prisma/client").$Enums.FulfillmentStatus;
    }>;
    handlePrestoWebhook(req: RawBodyRequest<Request>, signature: string): Promise<{
        received: boolean;
    }>;
    getTracking(orderId: string): Promise<{
        orderId: string;
        trackingId: string | null;
        status: import("@prisma/client").$Enums.FulfillmentStatus;
        eta: Date | null;
        currentLocation: any;
        estimatedDelivery: any;
        updates: any;
    } | {
        orderId: string;
        trackingId: string | null;
        status: import("@prisma/client").$Enums.FulfillmentStatus;
        eta: Date | null;
        currentLocation?: undefined;
        estimatedDelivery?: undefined;
        updates?: undefined;
    }>;
    updateFulfillmentStatus(id: string, updateFulfillmentStatusDto: UpdateFulfillmentStatusDto): Promise<{
        id: string;
        createdAt: Date;
        updatedAt: Date;
        status: import("@prisma/client").$Enums.FulfillmentStatus;
        orderId: string;
        provider: import("@prisma/client").$Enums.FulfillmentProvider;
        providerId: string | null;
        metadata: import("@prisma/client/runtime/library").JsonValue | null;
        trackingId: string | null;
        eta: Date | null;
        deliveredAt: Date | null;
    }>;
}
//# sourceMappingURL=fulfillment.controller.d.ts.map
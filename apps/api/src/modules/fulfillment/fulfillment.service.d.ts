import { PrismaService } from '../prisma/prisma.service';
import { CreateFulfillmentDto, UpdateFulfillmentStatusDto } from './dto/fulfillment.dto';
export declare class FulfillmentService {
    private prisma;
    private prestoApiKey;
    private prestoBaseUrl;
    constructor(prisma: PrismaService);
    createFulfillment(createFulfillmentDto: CreateFulfillmentDto): Promise<{
        fulfillmentId: string;
        trackingId: string | null;
        eta: Date | null;
        status: import("@prisma/client").$Enums.FulfillmentStatus;
    }>;
    handleWebhook(payload: any, signature: string): Promise<{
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
    updateFulfillmentStatus(fulfillmentId: string, updateFulfillmentStatusDto: UpdateFulfillmentStatusDto): Promise<{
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
    private createPrestoJob;
    private getPrestoTracking;
    private verifyPrestoSignature;
    private mapPrestoStatus;
    private mapFulfillmentToOrderStatus;
}
//# sourceMappingURL=fulfillment.service.d.ts.map
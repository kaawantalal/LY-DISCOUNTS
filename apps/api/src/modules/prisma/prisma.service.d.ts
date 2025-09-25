import { OnModuleInit, OnModuleDestroy } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { PrismaClient } from '@ly-discounts/schema';
export declare class PrismaService extends PrismaClient implements OnModuleInit, OnModuleDestroy {
    private configService;
    private readonly logger;
    constructor(configService: ConfigService);
    onModuleInit(): Promise<void>;
    onModuleDestroy(): Promise<void>;
    private enablePostGIS;
    findNearbyStores(lat: number, lng: number, radiusKm: number): Promise<unknown>;
    findOffersWithinGeoFence(lat: number, lng: number): Promise<unknown>;
    createStoreWithGeometry(data: {
        merchantId: string;
        name: string;
        phone?: string;
        address: string;
        city: string;
        latitude: number;
        longitude: number;
        timezone?: string;
        amenities?: any;
    }): Promise<any>;
}
//# sourceMappingURL=prisma.service.d.ts.map
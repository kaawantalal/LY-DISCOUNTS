import { RedemptionsService } from './redemptions.service';
import { CreateRedemptionDto, ScanRedemptionDto, ConfirmRedemptionDto, ManualRedemptionDto } from './dto/redemption.dto';
export declare class RedemptionsController {
    private readonly redemptionsService;
    constructor(redemptionsService: RedemptionsService);
    createRedemption(offerId: string, createRedemptionDto: CreateRedemptionDto, req: any): Promise<{
        tokenId: string;
        qrData: string;
        code: string;
        expiresAt: Date;
        offer: {
            id: string;
            title: string;
            titleAr: string;
            merchant: {
                name: string;
            };
        };
    }>;
    scanRedemption(scanRedemptionDto: ScanRedemptionDto, req: any): Promise<{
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
        store: {
            name: string;
        } | null;
        expiresAt: Date;
        scannedAt: Date;
    }>;
    confirmRedemption(confirmRedemptionDto: ConfirmRedemptionDto, req: any): Promise<{
        tokenId: string;
        status: "USED";
        usedAt: Date;
        offer: {
            id: string;
            title: string;
            titleAr: string;
        };
        user: {
            phoneE164: string;
        };
    }>;
    redeemByCode(manualRedemptionDto: ManualRedemptionDto, req: any): Promise<{
        tokenId: string;
        code: string;
        status: "USED";
        usedAt: Date;
        offer: {
            id: string;
            title: string;
            titleAr: string;
        };
        user: {
            phoneE164: string;
        };
    }>;
    getUserRedemptions(page: number | undefined, limit: number | undefined, req: any): Promise<{
        redemptions: ({
            store: {
                id: string;
                createdAt: Date;
                updatedAt: Date;
                name: string;
                merchantId: string;
                address: string;
                phone: string | null;
                city: string;
                timezone: string;
                amenities: import("@prisma/client/runtime/library").JsonValue | null;
            } | null;
            offer: {
                merchant: {
                    id: string;
                    createdAt: Date;
                    updatedAt: Date;
                    name: string;
                    status: import("@prisma/client").$Enums.MerchantStatus;
                    slug: string;
                    logoUrl: string | null;
                };
            } & {
                id: string;
                createdAt: Date;
                updatedAt: Date;
                title: string;
                titleAr: string;
                description: string | null;
                descAr: string | null;
                type: import("@prisma/client").$Enums.OfferType;
                values: import("@prisma/client/runtime/library").JsonValue;
                startsAt: Date;
                endsAt: Date;
                active: boolean;
                imageUrls: string[];
                terms: string | null;
                termsAr: string | null;
                merchantId: string;
                storeId: string | null;
            };
        } & {
            id: string;
            deviceHash: string;
            storeId: string | null;
            status: import("@prisma/client").$Enums.RedemptionStatus;
            userId: string;
            offerId: string;
            tokenId: string;
            qrData: string;
            code: string;
            ttlExpiresAt: Date;
            issuedAt: Date;
            scannedAt: Date | null;
            usedAt: Date | null;
        })[];
        total: number;
        page: number;
        limit: number;
        totalPages: number;
    }>;
    getMerchantRedemptions(page: number | undefined, limit: number | undefined, req: any): Promise<{
        redemptions: ({
            user: {
                phoneE164: string;
                id: string;
                email: string | null;
                locale: string;
                role: import("@prisma/client").$Enums.UserRole;
                deviceHash: string;
                createdAt: Date;
                updatedAt: Date;
            };
            store: {
                id: string;
                createdAt: Date;
                updatedAt: Date;
                name: string;
                merchantId: string;
                address: string;
                phone: string | null;
                city: string;
                timezone: string;
                amenities: import("@prisma/client/runtime/library").JsonValue | null;
            } | null;
            offer: {
                id: string;
                createdAt: Date;
                updatedAt: Date;
                title: string;
                titleAr: string;
                description: string | null;
                descAr: string | null;
                type: import("@prisma/client").$Enums.OfferType;
                values: import("@prisma/client/runtime/library").JsonValue;
                startsAt: Date;
                endsAt: Date;
                active: boolean;
                imageUrls: string[];
                terms: string | null;
                termsAr: string | null;
                merchantId: string;
                storeId: string | null;
            };
        } & {
            id: string;
            deviceHash: string;
            storeId: string | null;
            status: import("@prisma/client").$Enums.RedemptionStatus;
            userId: string;
            offerId: string;
            tokenId: string;
            qrData: string;
            code: string;
            ttlExpiresAt: Date;
            issuedAt: Date;
            scannedAt: Date | null;
            usedAt: Date | null;
        })[];
        total: number;
        page: number;
        limit: number;
        totalPages: number;
    }>;
}
//# sourceMappingURL=redemptions.controller.d.ts.map
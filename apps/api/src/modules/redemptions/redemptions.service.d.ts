import { PrismaService } from '../prisma/prisma.service';
import { CreateRedemptionDto, ScanRedemptionDto, ConfirmRedemptionDto, ManualRedemptionDto } from './dto/redemption.dto';
export declare class RedemptionsService {
    private prisma;
    constructor(prisma: PrismaService);
    createRedemption(userId: string, createRedemptionDto: CreateRedemptionDto): Promise<{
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
    scanRedemption(merchantUserId: string, scanRedemptionDto: ScanRedemptionDto): Promise<{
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
    confirmRedemption(merchantUserId: string, confirmRedemptionDto: ConfirmRedemptionDto): Promise<{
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
    redeemByCode(merchantUserId: string, manualRedemptionDto: ManualRedemptionDto): Promise<{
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
    getUserRedemptions(userId: string, page?: number, limit?: number): Promise<{
        redemptions: ({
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
                storeId: string | null;
                merchantId: string;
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
            };
            store: {
                id: string;
                createdAt: Date;
                updatedAt: Date;
                name: string;
                merchantId: string;
                phone: string | null;
                address: string;
                city: string;
                timezone: string;
                amenities: import("@prisma/client/runtime/library").JsonValue | null;
            } | null;
        } & {
            id: string;
            deviceHash: string;
            tokenId: string;
            qrData: string;
            code: string;
            status: import("@prisma/client").$Enums.RedemptionStatus;
            ttlExpiresAt: Date;
            issuedAt: Date;
            scannedAt: Date | null;
            usedAt: Date | null;
            offerId: string;
            userId: string;
            storeId: string | null;
        })[];
        total: number;
        page: number;
        limit: number;
        totalPages: number;
    }>;
    getMerchantRedemptions(merchantId: string, page?: number, limit?: number): Promise<{
        redemptions: ({
            user: {
                id: string;
                phoneE164: string;
                email: string | null;
                locale: string;
                role: import("@prisma/client").$Enums.UserRole;
                deviceHash: string;
                createdAt: Date;
                updatedAt: Date;
            };
            offer: {
                id: string;
                createdAt: Date;
                updatedAt: Date;
                storeId: string | null;
                merchantId: string;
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
            };
            store: {
                id: string;
                createdAt: Date;
                updatedAt: Date;
                name: string;
                merchantId: string;
                phone: string | null;
                address: string;
                city: string;
                timezone: string;
                amenities: import("@prisma/client/runtime/library").JsonValue | null;
            } | null;
        } & {
            id: string;
            deviceHash: string;
            tokenId: string;
            qrData: string;
            code: string;
            status: import("@prisma/client").$Enums.RedemptionStatus;
            ttlExpiresAt: Date;
            issuedAt: Date;
            scannedAt: Date | null;
            usedAt: Date | null;
            offerId: string;
            userId: string;
            storeId: string | null;
        })[];
        total: number;
        page: number;
        limit: number;
        totalPages: number;
    }>;
}
//# sourceMappingURL=redemptions.service.d.ts.map
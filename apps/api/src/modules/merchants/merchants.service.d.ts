import { PrismaService } from '../prisma/prisma.service';
import { CreateMerchantDto, UpdateMerchantDto } from './dto/merchants.dto';
import { MerchantStatus } from '@ly-discounts/schema';
export declare class MerchantsService {
    private prisma;
    constructor(prisma: PrismaService);
    create(createMerchantDto: CreateMerchantDto, userId: string): Promise<{
        id: string;
        createdAt: Date;
        updatedAt: Date;
        name: string;
        status: import("@ly-discounts/schema").$Enums.MerchantStatus;
        slug: string;
        logoUrl: string | null;
    }>;
    findAll(page?: number, limit?: number, status?: MerchantStatus): Promise<{
        data: ({
            stores: {
                id: string;
                name: string;
                city: string;
            }[];
            offers: {
                id: string;
                title: string;
            }[];
            _count: {
                follows: number;
                stores: number;
                offers: number;
            };
        } & {
            id: string;
            createdAt: Date;
            updatedAt: Date;
            name: string;
            status: import("@ly-discounts/schema").$Enums.MerchantStatus;
            slug: string;
            logoUrl: string | null;
        })[];
        pagination: {
            page: number;
            limit: number;
            total: number;
            totalPages: number;
            hasNext: boolean;
            hasPrev: boolean;
        };
    }>;
    findOne(id: string): Promise<{
        merchantUsers: ({
            user: {
                id: string;
                phoneE164: string;
                email: string | null;
            };
        } & {
            id: string;
            role: import("@ly-discounts/schema").$Enums.MerchantUserRole;
            createdAt: Date;
            userId: string;
            merchantId: string;
        })[];
        stores: ({
            storeHours: {
                id: string;
                storeId: string;
                day: number;
                openMinute: number;
                closeMinute: number;
            }[];
        } & {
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
        })[];
        offers: ({
            offerCategories: ({
                category: {
                    id: string;
                    slug: string;
                    nameEn: string;
                    nameAr: string;
                };
            } & {
                id: string;
                offerId: string;
                categoryId: string;
            })[];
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
            type: import("@ly-discounts/schema").$Enums.OfferType;
            values: import("@prisma/client/runtime/library").JsonValue;
            startsAt: Date;
            endsAt: Date;
            active: boolean;
            imageUrls: string[];
            terms: string | null;
            termsAr: string | null;
        })[];
        _count: {
            follows: number;
        };
    } & {
        id: string;
        createdAt: Date;
        updatedAt: Date;
        name: string;
        status: import("@ly-discounts/schema").$Enums.MerchantStatus;
        slug: string;
        logoUrl: string | null;
    }>;
    findBySlug(slug: string): Promise<{
        stores: ({
            storeHours: {
                id: string;
                storeId: string;
                day: number;
                openMinute: number;
                closeMinute: number;
            }[];
        } & {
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
        })[];
        offers: ({
            offerCategories: ({
                category: {
                    id: string;
                    slug: string;
                    nameEn: string;
                    nameAr: string;
                };
            } & {
                id: string;
                offerId: string;
                categoryId: string;
            })[];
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
            type: import("@ly-discounts/schema").$Enums.OfferType;
            values: import("@prisma/client/runtime/library").JsonValue;
            startsAt: Date;
            endsAt: Date;
            active: boolean;
            imageUrls: string[];
            terms: string | null;
            termsAr: string | null;
        })[];
        _count: {
            follows: number;
        };
    } & {
        id: string;
        createdAt: Date;
        updatedAt: Date;
        name: string;
        status: import("@ly-discounts/schema").$Enums.MerchantStatus;
        slug: string;
        logoUrl: string | null;
    }>;
    update(id: string, updateMerchantDto: UpdateMerchantDto, userId: string): Promise<{
        id: string;
        createdAt: Date;
        updatedAt: Date;
        name: string;
        status: import("@ly-discounts/schema").$Enums.MerchantStatus;
        slug: string;
        logoUrl: string | null;
    }>;
    updateStatus(id: string, status: MerchantStatus): Promise<{
        id: string;
        createdAt: Date;
        updatedAt: Date;
        name: string;
        status: import("@ly-discounts/schema").$Enums.MerchantStatus;
        slug: string;
        logoUrl: string | null;
    }>;
    remove(id: string, userId: string): Promise<{
        message: string;
    }>;
    getUserMerchants(userId: string): Promise<{
        userRole: import("@ly-discounts/schema").$Enums.MerchantUserRole;
        _count: {
            stores: number;
            offers: number;
        };
        id: string;
        createdAt: Date;
        updatedAt: Date;
        name: string;
        status: import("@ly-discounts/schema").$Enums.MerchantStatus;
        slug: string;
        logoUrl: string | null;
    }[]>;
}
//# sourceMappingURL=merchants.service.d.ts.map
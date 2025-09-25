export declare enum OfferType {
    PRODUCT = "product",
    SERVICE = "service"
}
export declare enum OfferStatus {
    DRAFT = "draft",
    PENDING = "pending",
    ACTIVE = "active",
    INACTIVE = "inactive",
    EXPIRED = "expired"
}
export declare class CreateOfferDto {
    title: string;
    description: string;
    type: OfferType;
    price: number;
    originalPrice: number;
    categoryId: string;
    images?: string[];
    stock?: number;
    expiresAt?: string;
    variants?: any[];
    specifications?: any;
}
export declare class UpdateOfferDto {
    title?: string;
    description?: string;
    price?: number;
    originalPrice?: number;
    images?: string[];
    stock?: number;
    expiresAt?: string;
    variants?: any[];
    specifications?: any;
    status?: OfferStatus;
}
//# sourceMappingURL=offer.dto.d.ts.map
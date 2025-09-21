export declare const ENDPOINTS: {
    readonly OFFERS: "/offers";
    readonly OFFER_DETAIL: (id: string) => string;
    readonly OFFER_REDEEM: (id: string) => string;
    readonly MERCHANTS: "/merchants";
    readonly MERCHANT_DETAIL: (id: string) => string;
    readonly MERCHANT_BRANCHES: (id: string) => string;
    readonly CATEGORIES: "/categories";
    readonly NOTIFICATIONS: "/notifications/inbox";
    readonly LOGIN: "/auth/login";
    readonly REGISTER: "/auth/register";
    readonly REFRESH: "/auth/refresh";
    readonly LOGOUT: "/auth/logout";
    readonly PROFILE: "/user/profile";
    readonly SAVED_OFFERS: "/user/saved-offers";
};
export interface OffersParams {
    status?: 'approved' | 'pending' | 'expired';
    category?: string;
    minDiscount?: number;
    lat?: number;
    lng?: number;
    radius?: number;
    sort?: 'distance' | 'discount' | 'rating' | 'expiry';
    page?: number;
    limit?: number;
}
export interface RedeemResponse {
    tokenId: string;
    expiresAt: number;
    qrCode?: string;
}
export interface NotificationItem {
    id: string;
    title: string;
    message: string;
    type: 'offer' | 'redeem' | 'system';
    read: boolean;
    createdAt: string;
    data?: any;
}
//# sourceMappingURL=endpoints.d.ts.map
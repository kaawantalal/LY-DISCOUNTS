import { AxiosInstance } from 'axios';
export declare const mockOffer: {
    id: string;
    title: string;
    merchantId: string;
    category: string;
    discountPercent: number;
    distanceKm: number;
    endAt: string;
    image: string;
    rating: number;
    status: string;
    description: string;
    terms: string;
    merchant: {
        id: string;
        name: string;
        logo: string;
        rating: number;
    };
};
export declare const mockOffers: {
    id: string;
    title: string;
    discountPercent: number;
    category: string | undefined;
    image: string;
    merchantId: string;
    distanceKm: number;
    endAt: string;
    rating: number;
    status: string;
    description: string;
    terms: string;
    merchant: {
        id: string;
        name: string;
        logo: string;
        rating: number;
    };
}[];
export declare const mockMerchant: {
    id: string;
    name: string;
    logo: string;
    rating: number;
    description: string;
    categories: string[];
};
export declare const mockBranches: {
    id: string;
    name: string;
    lat: number;
    lng: number;
    address: string;
    openHours: string;
    phone: string;
}[];
export declare const mockCategories: {
    id: string;
    name: string;
    icon: string;
}[];
declare const apiClient: AxiosInstance;
export declare const api: {
    getOffers: (params?: {
        status?: string;
        category?: string;
        minDiscount?: number;
        lat?: number;
        lng?: number;
        radius?: number;
        sort?: string;
    }) => Promise<any>;
    getOffer: (id: string) => Promise<any>;
    postRedeem: (id: string) => Promise<any>;
    getMerchant: (id: string) => Promise<any>;
    getMerchantBranches: (id: string) => Promise<any>;
    getCategories: () => Promise<any>;
    getNotifications: () => Promise<any>;
};
export default apiClient;
//# sourceMappingURL=client.d.ts.map
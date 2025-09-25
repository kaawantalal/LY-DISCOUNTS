import { AxiosInstance } from 'axios';
export declare const mockOffer: {
    id: string;
    title: string;
    merchantId: string;
    category: string;
    type: string;
    price: number;
    originalPrice: number;
    discountPercent: number;
    distanceKm: number;
    endAt: string;
    images: string[];
    rating: number;
    status: string;
    description: string;
    terms: string;
    stock: number;
    weight: string;
    dimensions: string;
    merchant: {
        id: string;
        name: string;
        logo: string;
        rating: number;
    };
    variants: {
        id: string;
        name: string;
        price: number;
        originalPrice: number;
        stock: number;
    }[];
    specifications: {
        ingredients: string[];
        allergens: string[];
        preparationTime: string;
    };
};
export declare const mockOffers: {
    id: string;
    title: string;
    type: string;
    price: number;
    originalPrice: number;
    discountPercent: number;
    category: string | undefined;
    images: string[];
    stock: number;
    merchantId: string;
    distanceKm: number;
    endAt: string;
    rating: number;
    status: string;
    description: string;
    terms: string;
    weight: string;
    dimensions: string;
    merchant: {
        id: string;
        name: string;
        logo: string;
        rating: number;
    };
    variants: {
        id: string;
        name: string;
        price: number;
        originalPrice: number;
        stock: number;
    }[];
    specifications: {
        ingredients: string[];
        allergens: string[];
        preparationTime: string;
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
    getCart: () => Promise<any>;
    addToCart: (offerId: string, variantId?: string, quantity?: number) => Promise<any>;
    updateCartItem: (itemId: string, quantity: number) => Promise<any>;
    removeFromCart: (itemId: string) => Promise<any>;
    clearCart: () => Promise<any>;
    createOrder: (orderData: {
        items: Array<{
            offerId: string;
            variantId?: string;
            quantity: number;
        }>;
        shippingAddress?: any;
        paymentMethod: string;
    }) => Promise<any>;
    getOrder: (orderId: string) => Promise<any>;
    initiatePayment: (orderId: string) => Promise<any>;
    getMerchantOffers: (merchantId: string) => Promise<any>;
    createOffer: (offerData: any) => Promise<any>;
    updateOffer: (offerId: string, offerData: any) => Promise<any>;
    deleteOffer: (offerId: string) => Promise<any>;
    registerNotificationToken: (token: string) => Promise<any>;
    getUserNotificationPreferences: (userId: string) => Promise<any>;
    getNearbyOffers: (location: {
        latitude: number;
        longitude: number;
        radius?: number;
    }) => Promise<any>;
    getUserAnalytics: () => Promise<any>;
    getMerchantAnalytics: (period?: string) => Promise<any>;
    createTicket: (ticketData: {
        subject: string;
        description: string;
        category: string;
        priority?: string;
    }) => Promise<any>;
    getTickets: () => Promise<any>;
    createChatSession: (merchantId?: string) => Promise<any>;
    sendChatMessage: (sessionId: string, message: string, type?: string) => Promise<any>;
};
export default apiClient;
//# sourceMappingURL=client.d.ts.map
import { mockOffer } from '../api/client';
export type Offer = typeof mockOffer;
export type Locale = 'en' | 'ar';
export type NodeType = 'root' | 'group' | 'category' | 'subcategory';
export interface CategoryNode {
    id: string;
    title: string;
    type: NodeType;
    parentId?: string;
    children?: string[];
    kind?: 'products' | 'services';
}
export interface CategorySelection {
    root: 'B2C' | 'B2B';
    kind: 'products' | 'services' | null;
    categoryId?: string;
}
export interface User {
    id?: string;
    locale: Locale;
    tier?: string;
    savedIds: string[];
    name?: string;
    email?: string;
    avatar?: string;
}
export interface OffersState {
    items: Offer[];
    loading: boolean;
    error?: string;
    page: number;
    hasMore: boolean;
}
export interface Filters {
    category?: string;
    minDiscount?: number;
    radiusKm?: number;
    sort?: 'distance' | 'discount' | 'rating' | 'expiry';
}
export interface CartItem {
    id: string;
    offerId: string;
    variantId?: string;
    quantity: number;
    price: number;
    title: string;
    image: string;
    merchant: {
        id: string;
        name: string;
    };
}
export interface CartState {
    items: CartItem[];
    total: number;
    itemCount: number;
    loading: boolean;
    error?: string;
}
export interface Order {
    id: string;
    userId: string;
    merchantId: string;
    status: 'PENDING' | 'PAID' | 'PREPARING' | 'OUT_FOR_DELIVERY' | 'DELIVERED' | 'CANCELLED' | 'REFUNDED';
    fulfillment: {
        mode: 'delivery' | 'pickup' | 'in_store';
        address?: any;
        storeId?: string;
    };
    items: Array<{
        offerId: string;
        qty: number;
        price: number;
        total: number;
        offer?: any;
    }>;
    subtotal: number;
    tax: number;
    total: number;
    currency: string;
    createdAt: string;
    updatedAt: string;
    paidAt?: string;
    cancelledAt?: string;
    user?: any;
    merchant?: any;
    payments?: Payment[];
    fulfillments?: Fulfillment[];
}
export interface Payment {
    id: string;
    orderId: string;
    provider: 'STRIPE' | 'PAYPAL' | 'CASH';
    providerId: string;
    status: 'PENDING' | 'PROCESSING' | 'COMPLETED' | 'FAILED' | 'REFUNDED';
    amount: number;
    currency: string;
    metadata?: any;
    createdAt: string;
    updatedAt: string;
    completedAt?: string;
    failedAt?: string;
}
export interface Fulfillment {
    id: string;
    orderId: string;
    provider: 'PRESTO' | 'MANUAL' | 'IN_STORE';
    providerId?: string;
    status: 'PENDING' | 'ACCEPTED' | 'PREPARING' | 'OUT_FOR_DELIVERY' | 'DELIVERED' | 'FAILED' | 'CANCELLED';
    trackingId?: string;
    eta?: string;
    metadata?: any;
    createdAt: string;
    updatedAt: string;
    deliveredAt?: string;
}
export interface Redemption {
    id: string;
    offerId: string;
    userId: string;
    storeId?: string;
    tokenId: string;
    qrData: string;
    code: string;
    status: 'ISSUED' | 'USED' | 'REVOKED';
    ttlExpiresAt: string;
    issuedAt: string;
    scannedAt?: string;
    usedAt?: string;
    deviceHash: string;
    offer?: any;
    user?: any;
    store?: any;
}
export interface OrderState {
    currentOrder?: Order;
    orders: Order[];
    loading: boolean;
    error?: string;
}
export interface RedemptionState {
    activeId?: string;
    token?: string;
    expiresAt?: number;
    status: 'idle' | 'pending' | 'confirmed' | 'expired';
    loading: boolean;
    error?: string;
}
export interface NotificationsState {
    unread: number;
    items: any[];
}
export interface NetworkState {
    online: boolean;
}
export interface AppState {
    user: User;
    offers: OffersState;
    filters: Filters;
    cart: CartState;
    orders: OrderState;
    redemption: RedemptionState;
    notifications: NotificationsState;
    net: NetworkState;
    taxonomy: Record<string, CategoryNode>;
    roots: {
        B2C: string[];
        B2B: string[];
    };
    selection: CategorySelection;
    actions: {
        setLocale: (locale: Locale) => void;
        toggleSaved: (id: string) => void;
        updateUser: (user: Partial<User>) => void;
        fetchHome: () => Promise<void>;
        fetchOffer: (id: string) => Promise<Offer>;
        loadMoreOffers: () => Promise<void>;
        refreshOffers: () => Promise<void>;
        setFilters: (filters: Partial<Filters>) => void;
        clearFilters: () => void;
        fetchCart: () => Promise<void>;
        addToCart: (offerId: string, variantId?: string, quantity?: number) => Promise<void>;
        updateCartItem: (itemId: string, quantity: number) => Promise<void>;
        removeFromCart: (itemId: string) => Promise<void>;
        clearCart: () => Promise<void>;
        createOrder: (items: Array<{
            offerId: string;
            qty: number;
        }>, fulfillment: {
            mode: 'delivery' | 'pickup' | 'in_store';
            address?: any;
            storeId?: string;
        }) => Promise<Order>;
        startPayment: (orderId: string) => Promise<{
            paymentId: string;
            clientSecret: string;
            amount: number;
            currency: string;
        }>;
        pollOrder: (orderId: string) => Promise<void>;
        fetchOrder: (orderId: string) => Promise<void>;
        fetchOrders: () => Promise<void>;
        cancelOrder: (orderId: string, reason?: string) => Promise<void>;
        createRedemption: (offerId: string, storeId?: string) => Promise<{
            tokenId: string;
            qrData: string;
            code: string;
            expiresAt: string;
        }>;
        clearRedemption: () => void;
        setOnline: (online: boolean) => void;
        fetchNotifications: () => Promise<void>;
        markAsRead: (id: string) => void;
        setRoot: (root: 'B2C' | 'B2B') => void;
        setKind: (kind: 'products' | 'services') => void;
        selectCategory: (id?: string) => void;
        clearSelection: () => void;
    };
}
export declare const useAppStore: import("zustand").UseBoundStore<import("zustand").StoreApi<AppState>>;
export declare const useUser: () => User;
export declare const useOffers: () => OffersState;
export declare const useFilters: () => Filters;
export declare const useCart: () => CartState;
export declare const useOrders: () => OrderState;
export declare const useNotifications: () => NotificationsState;
export declare const useNetwork: () => NetworkState;
export declare const useAppActions: () => {
    setLocale: (locale: Locale) => void;
    toggleSaved: (id: string) => void;
    updateUser: (user: Partial<User>) => void;
    fetchHome: () => Promise<void>;
    fetchOffer: (id: string) => Promise<Offer>;
    loadMoreOffers: () => Promise<void>;
    refreshOffers: () => Promise<void>;
    setFilters: (filters: Partial<Filters>) => void;
    clearFilters: () => void;
    fetchCart: () => Promise<void>;
    addToCart: (offerId: string, variantId?: string, quantity?: number) => Promise<void>;
    updateCartItem: (itemId: string, quantity: number) => Promise<void>;
    removeFromCart: (itemId: string) => Promise<void>;
    clearCart: () => Promise<void>;
    createOrder: (items: Array<{
        offerId: string;
        qty: number;
    }>, fulfillment: {
        mode: "delivery" | "pickup" | "in_store";
        address?: any;
        storeId?: string;
    }) => Promise<Order>;
    startPayment: (orderId: string) => Promise<{
        paymentId: string;
        clientSecret: string;
        amount: number;
        currency: string;
    }>;
    pollOrder: (orderId: string) => Promise<void>;
    fetchOrder: (orderId: string) => Promise<void>;
    fetchOrders: () => Promise<void>;
    cancelOrder: (orderId: string, reason?: string) => Promise<void>;
    createRedemption: (offerId: string, storeId?: string) => Promise<{
        tokenId: string;
        qrData: string;
        code: string;
        expiresAt: string;
    }>;
    clearRedemption: () => void;
    setOnline: (online: boolean) => void;
    fetchNotifications: () => Promise<void>;
    markAsRead: (id: string) => void;
    setRoot: (root: "B2C" | "B2B") => void;
    setKind: (kind: "products" | "services") => void;
    selectCategory: (id?: string) => void;
    clearSelection: () => void;
};
export declare const useTaxonomy: () => Record<string, CategoryNode>;
export declare const useRoots: () => {
    B2C: string[];
    B2B: string[];
};
export declare const useSelection: () => CategorySelection;
//# sourceMappingURL=appStore.d.ts.map
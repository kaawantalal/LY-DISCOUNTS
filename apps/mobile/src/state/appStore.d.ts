import { mockOffer } from '../api/client';
export type Offer = typeof mockOffer;
export type Locale = 'en' | 'ar';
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
export interface RedeemState {
    activeOfferId?: string;
    tokenId?: string;
    expiresAt?: number;
    status?: 'idle' | 'pending' | 'confirmed';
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
    redeem: RedeemState;
    notifications: NotificationsState;
    net: NetworkState;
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
        startRedeem: (id: string) => Promise<void>;
        confirmRedeem: () => void;
        cancelRedeem: () => void;
        setOnline: (online: boolean) => void;
        fetchNotifications: () => Promise<void>;
        markAsRead: (id: string) => void;
    };
}
export declare const useAppStore: import("zustand").UseBoundStore<import("zustand").StoreApi<AppState>>;
export declare const useUser: () => User;
export declare const useOffers: () => OffersState;
export declare const useFilters: () => Filters;
export declare const useRedeem: () => RedeemState;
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
    startRedeem: (id: string) => Promise<void>;
    confirmRedeem: () => void;
    cancelRedeem: () => void;
    setOnline: (online: boolean) => void;
    fetchNotifications: () => Promise<void>;
    markAsRead: (id: string) => void;
};
//# sourceMappingURL=appStore.d.ts.map
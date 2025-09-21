import { create } from 'zustand';
import { api, mockOffers, mockOffer } from '../api/client';

// Types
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
  // State
  user: User;
  offers: OffersState;
  filters: Filters;
  redeem: RedeemState;
  notifications: NotificationsState;
  net: NetworkState;
  
  // Actions
  actions: {
    // User actions
    setLocale: (locale: Locale) => void;
    toggleSaved: (id: string) => void;
    updateUser: (user: Partial<User>) => void;
    
    // Offers actions
    fetchHome: () => Promise<void>;
    fetchOffer: (id: string) => Promise<Offer>;
    loadMoreOffers: () => Promise<void>;
    refreshOffers: () => Promise<void>;
    setFilters: (filters: Partial<Filters>) => void;
    clearFilters: () => void;
    
    // Redeem actions
    startRedeem: (id: string) => Promise<void>;
    confirmRedeem: () => void;
    cancelRedeem: () => void;
    
    // Network actions
    setOnline: (online: boolean) => void;
    
    // Notifications actions
    fetchNotifications: () => Promise<void>;
    markAsRead: (id: string) => void;
  };
}

// Initial state
const initialState = {
  user: {
    id: 'demo-user',
    locale: 'en' as Locale,
    tier: 'premium',
    savedIds: ['o1', 'o3'],
    name: 'Demo User',
    email: 'demo@lydiscounts.com',
  },
  offers: {
    items: [],
    loading: false,
    error: undefined,
    page: 1,
    hasMore: true,
  },
  filters: {
    category: undefined,
    minDiscount: undefined,
    radiusKm: 10,
    sort: 'distance' as const,
  },
  redeem: {
    activeOfferId: undefined,
    tokenId: undefined,
    expiresAt: undefined,
    status: 'idle' as const,
  },
  notifications: {
    unread: 3,
    items: [],
  },
  net: {
    online: true,
  },
};

// Store
export const useAppStore = create<AppState>((set, get) => ({
  ...initialState,
  
  actions: {
    // User actions
    setLocale: (locale: Locale) => {
      set((state) => ({
        user: { ...state.user, locale },
      }));
    },
    
    toggleSaved: (id: string) => {
      set((state) => {
        const savedIds = state.user.savedIds.includes(id)
          ? state.user.savedIds.filter(savedId => savedId !== id)
          : [...state.user.savedIds, id];
        
        return {
          user: { ...state.user, savedIds },
        };
      });
    },
    
    updateUser: (user: Partial<User>) => {
      set((state) => ({
        user: { ...state.user, ...user },
      }));
    },
    
    // Offers actions
    fetchHome: async () => {
      set((state) => ({
        offers: { ...state.offers, loading: true, error: undefined },
      }));
      
      try {
        const response = await api.getOffers();
        const offers = response.offers || response;
        
        set((state) => ({
          offers: {
            ...state.offers,
            items: offers,
            loading: false,
            page: 1,
            hasMore: offers.length >= 10,
          },
        }));
      } catch (error) {
        set((state) => ({
          offers: {
            ...state.offers,
            loading: false,
            error: 'Failed to load offers',
          },
        }));
      }
    },
    
    fetchOffer: async (id: string) => {
      try {
        const offer = await api.getOffer(id);
        return offer;
      } catch (error) {
        console.warn('Failed to fetch offer:', error);
        return { ...mockOffer, id };
      }
    },
    
    loadMoreOffers: async () => {
      const { offers, filters } = get();
      if (offers.loading || !offers.hasMore) return;
      
      set((state) => ({
        offers: { ...state.offers, loading: true },
      }));
      
      try {
        const response = await api.getOffers({
          ...filters,
          page: offers.page + 1,
        });
        const newOffers = response.offers || response;
        
        set((state) => ({
          offers: {
            ...state.offers,
            items: [...state.offers.items, ...newOffers],
            loading: false,
            page: state.offers.page + 1,
            hasMore: newOffers.length >= 10,
          },
        }));
      } catch (error) {
        set((state) => ({
          offers: { ...state.offers, loading: false },
        }));
      }
    },
    
    refreshOffers: async () => {
      const { fetchHome } = get().actions;
      await fetchHome();
    },
    
    setFilters: (filters: Partial<Filters>) => {
      set((state) => ({
        filters: { ...state.filters, ...filters },
      }));
    },
    
    clearFilters: () => {
      set((state) => ({
        filters: {
          category: undefined,
          minDiscount: undefined,
          radiusKm: 10,
          sort: 'distance',
        },
      }));
    },
    
    // Redeem actions
    startRedeem: async (id: string) => {
      set((state) => ({
        redeem: { ...state.redeem, activeOfferId: id, status: 'pending' },
      }));
      
      try {
        const response = await api.postRedeem(id);
        set((state) => ({
          redeem: {
            ...state.redeem,
            tokenId: response.tokenId,
            expiresAt: response.expiresAt,
            status: 'pending',
          },
        }));
      } catch (error) {
        set((state) => ({
          redeem: { ...state.redeem, status: 'idle' },
        }));
      }
    },
    
    confirmRedeem: () => {
      set((state) => ({
        redeem: { ...state.redeem, status: 'confirmed' },
      }));
    },
    
    cancelRedeem: () => {
      set((state) => ({
        redeem: {
          activeOfferId: undefined,
          tokenId: undefined,
          expiresAt: undefined,
          status: 'idle',
        },
      }));
    },
    
    // Network actions
    setOnline: (online: boolean) => {
      set((state) => ({
        net: { ...state.net, online },
      }));
    },
    
    // Notifications actions
    fetchNotifications: async () => {
      try {
        const response = await api.getNotifications();
        set((state) => ({
          notifications: {
            ...state.notifications,
            items: response.notifications || [],
            unread: response.unread || 0,
          },
        }));
      } catch (error) {
        console.warn('Failed to fetch notifications:', error);
      }
    },
    
    markAsRead: (id: string) => {
      set((state) => ({
        notifications: {
          ...state.notifications,
          items: state.notifications.items.map(item =>
            item.id === id ? { ...item, read: true } : item
          ),
          unread: Math.max(0, state.notifications.unread - 1),
        },
      }));
    },
  },
}));

// Selectors for better performance
export const useUser = () => useAppStore((state) => state.user);
export const useOffers = () => useAppStore((state) => state.offers);
export const useFilters = () => useAppStore((state) => state.filters);
export const useRedeem = () => useAppStore((state) => state.redeem);
export const useNotifications = () => useAppStore((state) => state.notifications);
export const useNetwork = () => useAppStore((state) => state.net);
export const useAppActions = () => useAppStore((state) => state.actions);

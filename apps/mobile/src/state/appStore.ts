import { create } from 'zustand';
import { api, mockOffers, mockOffer } from '../api/client';

// Types
export type Offer = typeof mockOffer;
export type Locale = 'en' | 'ar';

export type NodeType = 'root' | 'group' | 'category' | 'subcategory';

export interface CategoryNode {
  id: string;
  title: string;
  type: NodeType;
  parentId?: string;
  children?: string[];
  kind?: 'products' | 'services'; // only for group/category
}

export interface CategorySelection {
  root: 'B2C' | 'B2B';
  kind: 'products' | 'services' | null;
  categoryId?: string; // selected category or subcategory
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
  // State
  user: User;
  offers: OffersState;
  filters: Filters;
  cart: CartState;
  orders: OrderState;
  redemption: RedemptionState;
  notifications: NotificationsState;
  net: NetworkState;
  taxonomy: Record<string, CategoryNode>;
  roots: { B2C: string[]; B2B: string[] };
  selection: CategorySelection;
  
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
    
    // Cart actions
    fetchCart: () => Promise<void>;
    addToCart: (offerId: string, variantId?: string, quantity?: number) => Promise<void>;
    updateCartItem: (itemId: string, quantity: number) => Promise<void>;
    removeFromCart: (itemId: string) => Promise<void>;
    clearCart: () => Promise<void>;
    
    // Order actions
    createOrder: (items: Array<{offerId: string, qty: number}>, fulfillment: {mode: 'delivery'|'pickup'|'in_store', address?: any, storeId?: string}) => Promise<Order>;
    startPayment: (orderId: string) => Promise<{paymentId: string, clientSecret: string, amount: number, currency: string}>;
    pollOrder: (orderId: string) => Promise<void>;
    fetchOrder: (orderId: string) => Promise<void>;
    fetchOrders: () => Promise<void>;
    cancelOrder: (orderId: string, reason?: string) => Promise<void>;
    
    // Redemption actions
    createRedemption: (offerId: string, storeId?: string) => Promise<{tokenId: string, qrData: string, code: string, expiresAt: string}>;
    clearRedemption: () => void;
    
    // Network actions
    setOnline: (online: boolean) => void;
    
    // Notifications actions
    fetchNotifications: () => Promise<void>;
    markAsRead: (id: string) => void;
    
    // Category actions
    setRoot: (root: 'B2C' | 'B2B') => void;
    setKind: (kind: 'products' | 'services') => void;
    selectCategory: (id?: string) => void;
    clearSelection: () => void;
  };
}

// Seed taxonomy data
const seedTaxonomy: Record<string, CategoryNode> = {
  // B2C roots
  b2c_products: { 
    id: 'b2c_products', 
    title: 'Products', 
    type: 'group', 
    kind: 'products', 
    children: ['b2c_food', 'b2c_fashion'] 
  },
  b2c_services: { 
    id: 'b2c_services', 
    title: 'Services', 
    type: 'group', 
    kind: 'services', 
    children: ['b2c_beauty', 'b2c_entertainment'] 
  },
  b2c_food: { 
    id: 'b2c_food', 
    title: 'Food & Grocery', 
    type: 'category', 
    kind: 'products', 
    parentId: 'b2c_products',
    children: ['b2c_food_pizza', 'b2c_food_healthy'] 
  },
  b2c_fashion: { 
    id: 'b2c_fashion', 
    title: 'Fashion & Beauty', 
    type: 'category', 
    kind: 'products', 
    parentId: 'b2c_products',
    children: ['b2c_fashion_clothing', 'b2c_fashion_shoes'] 
  },
  b2c_beauty: { 
    id: 'b2c_beauty', 
    title: 'Beauty & Wellness', 
    type: 'category', 
    kind: 'services', 
    parentId: 'b2c_services',
    children: ['b2c_beauty_salon', 'b2c_beauty_spa'] 
  },
  b2c_entertainment: { 
    id: 'b2c_entertainment', 
    title: 'Entertainment', 
    type: 'category', 
    kind: 'services', 
    parentId: 'b2c_services',
    children: ['b2c_entertainment_cinema', 'b2c_entertainment_gaming'] 
  },
  b2c_food_pizza: { 
    id: 'b2c_food_pizza', 
    title: 'Pizza', 
    type: 'subcategory',
    parentId: 'b2c_food'
  },
  b2c_food_healthy: { 
    id: 'b2c_food_healthy', 
    title: 'Healthy Food', 
    type: 'subcategory',
    parentId: 'b2c_food'
  },
  b2c_fashion_clothing: { 
    id: 'b2c_fashion_clothing', 
    title: 'Clothing', 
    type: 'subcategory',
    parentId: 'b2c_fashion'
  },
  b2c_fashion_shoes: { 
    id: 'b2c_fashion_shoes', 
    title: 'Shoes', 
    type: 'subcategory',
    parentId: 'b2c_fashion'
  },
  b2c_beauty_salon: { 
    id: 'b2c_beauty_salon', 
    title: 'Hair Salon', 
    type: 'subcategory',
    parentId: 'b2c_beauty'
  },
  b2c_beauty_spa: { 
    id: 'b2c_beauty_spa', 
    title: 'Spa & Massage', 
    type: 'subcategory',
    parentId: 'b2c_beauty'
  },
  b2c_entertainment_cinema: { 
    id: 'b2c_entertainment_cinema', 
    title: 'Cinema', 
    type: 'subcategory',
    parentId: 'b2c_entertainment'
  },
  b2c_entertainment_gaming: { 
    id: 'b2c_entertainment_gaming', 
    title: 'Gaming', 
    type: 'subcategory',
    parentId: 'b2c_entertainment'
  },
  
  // B2B roots
  b2b_products: { 
    id: 'b2b_products', 
    title: 'Products', 
    type: 'group', 
    kind: 'products', 
    children: ['b2b_supplies', 'b2b_equipment'] 
  },
  b2b_services: { 
    id: 'b2b_services', 
    title: 'Services', 
    type: 'group', 
    kind: 'services', 
    children: ['b2b_marketing', 'b2b_cleaning'] 
  },
  b2b_supplies: { 
    id: 'b2b_supplies', 
    title: 'Office Supplies', 
    type: 'category', 
    kind: 'products', 
    parentId: 'b2b_products',
    children: ['b2b_supplies_stationery', 'b2b_supplies_tech'] 
  },
  b2b_equipment: { 
    id: 'b2b_equipment', 
    title: 'Equipment', 
    type: 'category', 
    kind: 'products', 
    parentId: 'b2b_products',
    children: ['b2b_equipment_office', 'b2b_equipment_industrial'] 
  },
  b2b_marketing: { 
    id: 'b2b_marketing', 
    title: 'Marketing', 
    type: 'category', 
    kind: 'services', 
    parentId: 'b2b_services',
    children: ['b2b_marketing_digital', 'b2b_marketing_print'] 
  },
  b2b_cleaning: { 
    id: 'b2b_cleaning', 
    title: 'Cleaning Services', 
    type: 'category', 
    kind: 'services', 
    parentId: 'b2b_services',
    children: ['b2b_cleaning_office', 'b2b_cleaning_industrial'] 
  },
  b2b_supplies_stationery: { 
    id: 'b2b_supplies_stationery', 
    title: 'Stationery', 
    type: 'subcategory',
    parentId: 'b2b_supplies'
  },
  b2b_supplies_tech: { 
    id: 'b2b_supplies_tech', 
    title: 'Tech Supplies', 
    type: 'subcategory',
    parentId: 'b2b_supplies'
  },
  b2b_equipment_office: { 
    id: 'b2b_equipment_office', 
    title: 'Office Equipment', 
    type: 'subcategory',
    parentId: 'b2b_equipment'
  },
  b2b_equipment_industrial: { 
    id: 'b2b_equipment_industrial', 
    title: 'Industrial Equipment', 
    type: 'subcategory',
    parentId: 'b2b_equipment'
  },
  b2b_marketing_digital: { 
    id: 'b2b_marketing_digital', 
    title: 'Digital Marketing', 
    type: 'subcategory',
    parentId: 'b2b_marketing'
  },
  b2b_marketing_print: { 
    id: 'b2b_marketing_print', 
    title: 'Print Marketing', 
    type: 'subcategory',
    parentId: 'b2b_marketing'
  },
  b2b_cleaning_office: { 
    id: 'b2b_cleaning_office', 
    title: 'Office Cleaning', 
    type: 'subcategory',
    parentId: 'b2b_cleaning'
  },
  b2b_cleaning_industrial: { 
    id: 'b2b_cleaning_industrial', 
    title: 'Industrial Cleaning', 
    type: 'subcategory',
    parentId: 'b2b_cleaning'
  },
};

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
  cart: {
    items: [],
    total: 0,
    itemCount: 0,
    loading: false,
    error: undefined,
  },
  orders: {
    currentOrder: undefined,
    orders: [],
    loading: false,
    error: undefined,
  },
  redemption: {
    activeId: undefined,
    token: undefined,
    expiresAt: undefined,
    status: 'idle',
    loading: false,
    error: undefined,
  },
  notifications: {
    unread: 3,
    items: [],
  },
  net: {
    online: true,
  },
  taxonomy: seedTaxonomy,
  roots: { 
    B2C: ['b2c_products', 'b2c_services'], 
    B2B: ['b2b_products', 'b2b_services'] 
  },
  selection: { 
    root: 'B2C' as const, 
    kind: null, 
    categoryId: undefined 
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
    
    // Cart actions
    fetchCart: async () => {
      set((state) => ({
        cart: { ...state.cart, loading: true, error: undefined },
      }));
      
      try {
        const response = await api.getCart();
        set((state) => ({
          cart: {
            ...state.cart,
            items: response.items || [],
            total: response.total || 0,
            itemCount: response.itemCount || 0,
            loading: false,
          },
        }));
      } catch (error) {
        set((state) => ({
          cart: {
            ...state.cart,
            loading: false,
            error: 'Failed to load cart',
          },
        }));
      }
    },
    
    addToCart: async (offerId: string, variantId?: string, quantity: number = 1) => {
      try {
        await api.addToCart(offerId, variantId, quantity);
        // Refresh cart after adding
        const { fetchCart } = get().actions;
        await fetchCart();
      } catch (error) {
        console.warn('Failed to add to cart:', error);
      }
    },
    
    updateCartItem: async (itemId: string, quantity: number) => {
      try {
        await api.updateCartItem(itemId, quantity);
        // Refresh cart after updating
        const { fetchCart } = get().actions;
        await fetchCart();
      } catch (error) {
        console.warn('Failed to update cart item:', error);
      }
    },
    
    removeFromCart: async (itemId: string) => {
      try {
        await api.removeFromCart(itemId);
        // Refresh cart after removing
        const { fetchCart } = get().actions;
        await fetchCart();
      } catch (error) {
        console.warn('Failed to remove from cart:', error);
      }
    },
    
    clearCart: async () => {
      try {
        await api.clearCart();
        set((state) => ({
          cart: {
            items: [],
            total: 0,
            itemCount: 0,
            loading: false,
            error: undefined,
          },
        }));
      } catch (error) {
        console.warn('Failed to clear cart:', error);
      }
    },
    
    // Order actions
    createOrder: async (items: Array<{offerId: string, qty: number}>, fulfillment: {mode: 'delivery'|'pickup'|'in_store', address?: any, storeId?: string}) => {
      set((state) => ({
        orders: { ...state.orders, loading: true, error: undefined },
      }));
      
      try {
        const response = await api.createOrder({ items, fulfillment });
        set((state) => ({
          orders: {
            ...state.orders,
            currentOrder: response,
            loading: false,
          },
        }));
        return response;
      } catch (error) {
        set((state) => ({
          orders: {
            ...state.orders,
            loading: false,
            error: 'Failed to create order',
          },
        }));
        throw error;
      }
    },

    startPayment: async (orderId: string) => {
      try {
        const response = await api.createPaymentIntent({ orderId });
        return response;
      } catch (error) {
        console.error('Failed to start payment:', error);
        throw error;
      }
    },

    pollOrder: async (orderId: string) => {
      try {
        const order = await api.getOrder(orderId);
        set((state) => ({
          orders: {
            ...state.orders,
            currentOrder: order,
          },
        }));
      } catch (error) {
        console.error('Failed to poll order:', error);
      }
    },

    cancelOrder: async (orderId: string, reason?: string) => {
      set((state) => ({
        orders: { ...state.orders, loading: true, error: undefined },
      }));
      
      try {
        const response = await api.cancelOrder(orderId, { reason });
        set((state) => ({
          orders: {
            ...state.orders,
            currentOrder: response,
            loading: false,
          },
        }));
      } catch (error) {
        set((state) => ({
          orders: {
            ...state.orders,
            loading: false,
            error: 'Failed to cancel order',
          },
        }));
        throw error;
      }
    },
    
    fetchOrder: async (orderId: string) => {
      set((state) => ({
        orders: { ...state.orders, loading: true, error: undefined },
      }));
      
      try {
        const response = await api.getOrder(orderId);
        set((state) => ({
          orders: {
            ...state.orders,
            currentOrder: response,
            loading: false,
          },
        }));
      } catch (error) {
        set((state) => ({
          orders: {
            ...state.orders,
            loading: false,
            error: 'Failed to fetch order',
          },
        }));
      }
    },
    
    fetchOrders: async () => {
      set((state) => ({
        orders: { ...state.orders, loading: true, error: undefined },
      }));
      
      try {
        // Mock implementation - in real app, this would fetch user's orders
        const mockOrders = [
          {
            id: 'order_1',
            status: 'delivered' as const,
            total: 25.99,
            items: [],
            paymentMethod: 'tlink',
            createdAt: new Date(Date.now() - 86400000).toISOString(),
            updatedAt: new Date(Date.now() - 3600000).toISOString(),
          }
        ];
        
        set((state) => ({
          orders: {
            ...state.orders,
            orders: mockOrders,
            loading: false,
          },
        }));
      } catch (error) {
        set((state) => ({
          orders: {
            ...state.orders,
            loading: false,
            error: 'Failed to fetch orders',
          },
        }));
      }
    },
    
    initiatePayment: async (orderId: string) => {
      try {
        const response = await api.initiatePayment(orderId);
        return response.paymentUrl;
      } catch (error) {
        console.warn('Failed to initiate payment:', error);
        throw error;
      }
    },

    // Redemption actions
    createRedemption: async (offerId: string, storeId?: string) => {
      set((state) => ({
        redemption: { ...state.redemption, loading: true, error: undefined },
      }));
      
      try {
        const response = await api.createRedemption(offerId, { storeId });
        set((state) => ({
          redemption: {
            ...state.redemption,
            activeId: response.tokenId,
            token: response.tokenId,
            expiresAt: new Date(response.expiresAt).getTime(),
            status: 'pending',
            loading: false,
          },
        }));
        return response;
      } catch (error) {
        set((state) => ({
          redemption: {
            ...state.redemption,
            loading: false,
            error: 'Failed to create redemption',
          },
        }));
        throw error;
      }
    },

    clearRedemption: () => {
      set((state) => ({
        redemption: {
          ...state.redemption,
          activeId: undefined,
          token: undefined,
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
    
    // Category actions
    setRoot: (root: 'B2C' | 'B2B') => {
      set((state) => ({
        selection: {
          root,
          kind: null,
          categoryId: undefined,
        },
      }));
    },
    
    setKind: (kind: 'products' | 'services') => {
      set((state) => ({
        selection: {
          ...state.selection,
          kind,
          categoryId: undefined,
        },
      }));
    },
    
    selectCategory: (id?: string) => {
      set((state) => {
        const taxonomy = state.taxonomy;
        const node = id ? taxonomy[id] : null;
        
        return {
          selection: {
            ...state.selection,
            kind: node?.kind || state.selection.kind,
            categoryId: id,
          },
        };
      });
    },
    
    clearSelection: () => {
      set((state) => ({
        selection: {
          root: 'B2C',
          kind: null,
          categoryId: undefined,
        },
      }));
    },
  },
}));

// Selectors for better performance
export const useUser = () => useAppStore((state) => state.user);
export const useOffers = () => useAppStore((state) => state.offers);
export const useFilters = () => useAppStore((state) => state.filters);
export const useCart = () => useAppStore((state) => state.cart);
export const useOrders = () => useAppStore((state) => state.orders);
export const useNotifications = () => useAppStore((state) => state.notifications);
export const useNetwork = () => useAppStore((state) => state.net);
export const useAppActions = () => useAppStore((state) => state.actions);
export const useTaxonomy = () => useAppStore((state) => state.taxonomy);
export const useRoots = () => useAppStore((state) => state.roots);
export const useSelection = () => useAppStore((state) => state.selection);

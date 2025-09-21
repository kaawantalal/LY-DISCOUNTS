// API endpoint constants
export const ENDPOINTS = {
  // Offers
  OFFERS: '/offers',
  OFFER_DETAIL: (id: string) => `/offers/${id}`,
  OFFER_REDEEM: (id: string) => `/offers/${id}/redeem`,
  
  // Merchants
  MERCHANTS: '/merchants',
  MERCHANT_DETAIL: (id: string) => `/merchants/${id}`,
  MERCHANT_BRANCHES: (id: string) => `/merchants/${id}/branches`,
  
  // Categories
  CATEGORIES: '/categories',
  
  // Notifications
  NOTIFICATIONS: '/notifications/inbox',
  
  // Auth
  LOGIN: '/auth/login',
  REGISTER: '/auth/register',
  REFRESH: '/auth/refresh',
  LOGOUT: '/auth/logout',
  
  // User
  PROFILE: '/user/profile',
  SAVED_OFFERS: '/user/saved-offers',
} as const;

// Query parameter types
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

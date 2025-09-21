import axios, { AxiosInstance, AxiosResponse } from 'axios';
import { colors } from '../theme/tokens';

// Mock data for fallback
export const mockOffer = {
  id: "o1",
  title: "20% off Pizza",
  merchantId: "m1",
  category: "Food",
  discountPercent: 20,
  distanceKm: 1.2,
  endAt: new Date(Date.now() + 86400000).toISOString(),
  image: "https://picsum.photos/seed/pizza/800/600",
  rating: 4.6,
  status: "approved",
  description: "Delicious pizza with fresh ingredients",
  terms: "Valid for dine-in only. Cannot be combined with other offers.",
  merchant: {
    id: "m1",
    name: "Demo Pizza Place",
    logo: "https://picsum.photos/seed/logo/160/160",
    rating: 4.5,
  },
};

export const mockOffers = Array.from({ length: 8 }, (_, i) => ({
  ...mockOffer,
  id: `o${i + 1}`,
  title: `${10 + 5 * i}% off ${['Pizza', 'Burger', 'Coffee', 'Sushi', 'Pasta', 'Salad', 'Sandwich', 'Dessert'][i]}`,
  discountPercent: 10 + 5 * i,
  category: ['Food', 'Food', 'Beverage', 'Food', 'Food', 'Food', 'Food', 'Dessert'][i],
  image: `https://picsum.photos/seed/${['pizza', 'burger', 'coffee', 'sushi', 'pasta', 'salad', 'sandwich', 'dessert'][i]}/800/600`,
}));

export const mockMerchant = {
  id: "m1",
  name: "Demo Merchant",
  logo: "https://picsum.photos/seed/logo/160/160",
  rating: 4.5,
  description: "A great place to eat",
  categories: ["Food", "Restaurant"],
};

export const mockBranches = [
  {
    id: "b1",
    name: "Main Branch",
    lat: 32.88,
    lng: 13.19,
    address: "Tripoli, Libya",
    openHours: "09:00–23:00",
    phone: "+218-21-123-4567",
  },
];

export const mockCategories = [
  { id: "food", name: "Food", icon: "food" },
  { id: "beverage", name: "Beverage", icon: "cup" },
  { id: "shopping", name: "Shopping", icon: "shopping" },
  { id: "beauty", name: "Beauty", icon: "face-woman" },
  { id: "fitness", name: "Fitness", icon: "dumbbell" },
  { id: "entertainment", name: "Entertainment", icon: "movie" },
];

// API Client setup
const baseURL = __DEV__ ? 'http://localhost:3001' : 'https://api.lydiscounts.com';

const apiClient: AxiosInstance = axios.create({
  baseURL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor for auth
apiClient.interceptors.request.use(
  (config) => {
    // Add auth token if available
    const token = 'demo-token'; // In real app, get from secure storage
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Response interceptor for error handling
apiClient.interceptors.response.use(
  (response: AxiosResponse) => response,
  (error) => {
    console.warn('API Error:', error.message);
    return Promise.reject(error);
  }
);

// API functions with mock fallbacks
export const api = {
  // Get offers with filters
  getOffers: async (params: {
    status?: string;
    category?: string;
    minDiscount?: number;
    lat?: number;
    lng?: number;
    radius?: number;
    sort?: string;
  } = {}) => {
    try {
      const response = await apiClient.get('/offers', { params });
      return response.data;
    } catch (error) {
      console.warn('Using mock offers data');
      return { offers: mockOffers, total: mockOffers.length };
    }
  },

  // Get single offer
  getOffer: async (id: string) => {
    try {
      const response = await apiClient.get(`/offers/${id}`);
      return response.data;
    } catch (error) {
      console.warn('Using mock offer data');
      return { ...mockOffer, id };
    }
  },

  // Redeem offer
  postRedeem: async (id: string) => {
    try {
      const response = await apiClient.post(`/offers/${id}/redeem`);
      return response.data;
    } catch (error) {
      console.warn('Using mock redeem data');
      return {
        tokenId: `rt_demo_${Date.now()}`,
        expiresAt: Date.now() + 60000, // 1 minute
      };
    }
  },

  // Get merchant
  getMerchant: async (id: string) => {
    try {
      const response = await apiClient.get(`/merchants/${id}`);
      return response.data;
    } catch (error) {
      console.warn('Using mock merchant data');
      return { ...mockMerchant, id };
    }
  },

  // Get merchant branches
  getMerchantBranches: async (id: string) => {
    try {
      const response = await apiClient.get(`/merchants/${id}/branches`);
      return response.data;
    } catch (error) {
      console.warn('Using mock branches data');
      return mockBranches;
    }
  },

  // Get categories
  getCategories: async () => {
    try {
      const response = await apiClient.get('/categories');
      return response.data;
    } catch (error) {
      console.warn('Using mock categories data');
      return mockCategories;
    }
  },

  // Get notifications
  getNotifications: async () => {
    try {
      const response = await apiClient.get('/notifications/inbox');
      return response.data;
    } catch (error) {
      console.warn('Using mock notifications data');
      return { notifications: [], unread: 0 };
    }
  },
};

export default apiClient;

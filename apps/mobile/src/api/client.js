"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.api = exports.mockCategories = exports.mockBranches = exports.mockMerchant = exports.mockOffers = exports.mockOffer = void 0;
const axios_1 = __importDefault(require("axios"));
// Mock data for fallback
exports.mockOffer = {
    id: "o1",
    title: "Margherita Pizza",
    merchantId: "m1",
    category: "Food",
    type: "product", // "product" or "service"
    price: 15.99,
    originalPrice: 19.99,
    discountPercent: 20,
    distanceKm: 1.2,
    endAt: new Date(Date.now() + 86400000).toISOString(),
    images: [
        "https://picsum.photos/seed/pizza1/800/600",
        "https://picsum.photos/seed/pizza2/800/600"
    ],
    rating: 4.6,
    status: "active",
    description: "Delicious Margherita pizza with fresh mozzarella, tomato sauce, and basil",
    terms: "Fresh ingredients, made to order. Delivery available.",
    stock: 50,
    weight: "500g",
    dimensions: "30cm diameter",
    merchant: {
        id: "m1",
        name: "Demo Pizza Place",
        logo: "https://picsum.photos/seed/logo/160/160",
        rating: 4.5,
    },
    variants: [
        {
            id: "v1",
            name: "Small",
            price: 12.99,
            originalPrice: 15.99,
            stock: 30
        },
        {
            id: "v2",
            name: "Large",
            price: 18.99,
            originalPrice: 22.99,
            stock: 20
        }
    ],
    specifications: {
        ingredients: ["Mozzarella", "Tomato sauce", "Fresh basil", "Olive oil"],
        allergens: ["Gluten", "Dairy"],
        preparationTime: "15-20 minutes"
    }
};
exports.mockOffers = Array.from({ length: 8 }, (_, i) => {
    const items = [
        { name: 'Margherita Pizza', type: 'product', price: 15.99, originalPrice: 19.99 },
        { name: 'Beef Burger', type: 'product', price: 12.99, originalPrice: 15.99 },
        { name: 'Cappuccino', type: 'product', price: 4.99, originalPrice: 5.99 },
        { name: 'Sushi Platter', type: 'product', price: 24.99, originalPrice: 29.99 },
        { name: 'Pasta Carbonara', type: 'product', price: 18.99, originalPrice: 22.99 },
        { name: 'Caesar Salad', type: 'product', price: 11.99, originalPrice: 13.99 },
        { name: 'Club Sandwich', type: 'product', price: 9.99, originalPrice: 11.99 },
        { name: 'Chocolate Cake', type: 'product', price: 7.99, originalPrice: 9.99 }
    ];
    const item = items[i];
    const discountPercent = Math.round(((item.originalPrice - item.price) / item.originalPrice) * 100);
    return {
        ...exports.mockOffer,
        id: `o${i + 1}`,
        title: item.name,
        type: item.type,
        price: item.price,
        originalPrice: item.originalPrice,
        discountPercent,
        category: ['Food', 'Food', 'Beverage', 'Food', 'Food', 'Food', 'Food', 'Dessert'][i],
        images: [
            `https://picsum.photos/seed/${['pizza', 'burger', 'coffee', 'sushi', 'pasta', 'salad', 'sandwich', 'dessert'][i]}/800/600`,
            `https://picsum.photos/seed/${['pizza', 'burger', 'coffee', 'sushi', 'pasta', 'salad', 'sandwich', 'dessert'][i]}2/800/600`
        ],
        stock: Math.floor(Math.random() * 50) + 10,
    };
});
exports.mockMerchant = {
    id: "m1",
    name: "Demo Merchant",
    logo: "https://picsum.photos/seed/logo/160/160",
    rating: 4.5,
    description: "A great place to eat",
    categories: ["Food", "Restaurant"],
};
exports.mockBranches = [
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
exports.mockCategories = [
    { id: "food", name: "Food", icon: "food" },
    { id: "beverage", name: "Beverage", icon: "cup" },
    { id: "shopping", name: "Shopping", icon: "shopping" },
    { id: "beauty", name: "Beauty", icon: "face-woman" },
    { id: "fitness", name: "Fitness", icon: "dumbbell" },
    { id: "entertainment", name: "Entertainment", icon: "movie" },
];
// API Client setup
const baseURL = __DEV__ ? 'http://localhost:3001' : 'https://api.lydiscounts.com';
const apiClient = axios_1.default.create({
    baseURL,
    timeout: 10000,
    headers: {
        'Content-Type': 'application/json',
    },
});
// Request interceptor for auth
apiClient.interceptors.request.use((config) => {
    // Add auth token if available
    const token = 'demo-token'; // In real app, get from secure storage
    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
}, (error) => Promise.reject(error));
// Response interceptor for error handling
apiClient.interceptors.response.use((response) => response, (error) => {
    console.warn('API Error:', error.message);
    return Promise.reject(error);
});
// API functions with mock fallbacks
exports.api = {
    // Get offers with filters
    getOffers: async (params = {}) => {
        try {
            const response = await apiClient.get('/offers', { params });
            return response.data;
        }
        catch (error) {
            console.warn('Using mock offers data');
            return { offers: exports.mockOffers, total: exports.mockOffers.length };
        }
    },
    // Get single offer
    getOffer: async (id) => {
        try {
            const response = await apiClient.get(`/offers/${id}`);
            return response.data;
        }
        catch (error) {
            console.warn('Using mock offer data');
            return { ...exports.mockOffer, id };
        }
    },
    // Redeem offer
    postRedeem: async (id) => {
        try {
            const response = await apiClient.post(`/offers/${id}/redeem`);
            return response.data;
        }
        catch (error) {
            console.warn('Using mock redeem data');
            return {
                tokenId: `rt_demo_${Date.now()}`,
                expiresAt: Date.now() + 60000, // 1 minute
            };
        }
    },
    // Get merchant
    getMerchant: async (id) => {
        try {
            const response = await apiClient.get(`/merchants/${id}`);
            return response.data;
        }
        catch (error) {
            console.warn('Using mock merchant data');
            return { ...exports.mockMerchant, id };
        }
    },
    // Get merchant branches
    getMerchantBranches: async (id) => {
        try {
            const response = await apiClient.get(`/merchants/${id}/branches`);
            return response.data;
        }
        catch (error) {
            console.warn('Using mock branches data');
            return exports.mockBranches;
        }
    },
    // Get categories
    getCategories: async () => {
        try {
            const response = await apiClient.get('/categories');
            return response.data;
        }
        catch (error) {
            console.warn('Using mock categories data');
            return exports.mockCategories;
        }
    },
    // Get notifications
    getNotifications: async () => {
        try {
            const response = await apiClient.get('/notifications/inbox');
            return response.data;
        }
        catch (error) {
            console.warn('Using mock notifications data');
            return { notifications: [], unread: 0 };
        }
    },
    // Cart operations
    getCart: async () => {
        try {
            const response = await apiClient.get('/cart');
            return response.data;
        }
        catch (error) {
            console.warn('Using mock cart data');
            return { items: [], total: 0, itemCount: 0 };
        }
    },
    addToCart: async (offerId, variantId, quantity = 1) => {
        try {
            const response = await apiClient.post('/cart/items', {
                offerId,
                variantId,
                quantity
            });
            return response.data;
        }
        catch (error) {
            console.warn('Using mock add to cart');
            return { success: true, itemId: `cart_${Date.now()}` };
        }
    },
    updateCartItem: async (itemId, quantity) => {
        try {
            const response = await apiClient.put(`/cart/items/${itemId}`, { quantity });
            return response.data;
        }
        catch (error) {
            console.warn('Using mock update cart item');
            return { success: true };
        }
    },
    removeFromCart: async (itemId) => {
        try {
            const response = await apiClient.delete(`/cart/items/${itemId}`);
            return response.data;
        }
        catch (error) {
            console.warn('Using mock remove from cart');
            return { success: true };
        }
    },
    clearCart: async () => {
        try {
            const response = await apiClient.delete('/cart');
            return response.data;
        }
        catch (error) {
            console.warn('Using mock clear cart');
            return { success: true };
        }
    },
    // Order operations
    createOrder: async (orderData) => {
        try {
            const response = await apiClient.post('/orders', orderData);
            return response.data;
        }
        catch (error) {
            console.warn('Using mock create order');
            return {
                orderId: `order_${Date.now()}`,
                status: 'pending',
                total: 25.99,
                paymentUrl: 'https://tlink.ly/payment/demo'
            };
        }
    },
    getOrder: async (orderId) => {
        try {
            const response = await apiClient.get(`/orders/${orderId}`);
            return response.data;
        }
        catch (error) {
            console.warn('Using mock order data');
            return {
                id: orderId,
                status: 'completed',
                total: 25.99,
                items: [],
                createdAt: new Date().toISOString()
            };
        }
    },
    // Payment operations
    initiatePayment: async (orderId) => {
        try {
            const response = await apiClient.post(`/orders/${orderId}/payment`);
            return response.data;
        }
        catch (error) {
            console.warn('Using mock payment initiation');
            return {
                paymentUrl: 'https://tlink.ly/payment/demo',
                paymentId: `pay_${Date.now()}`
            };
        }
    },
    // Merchant operations
    getMerchantOffers: async (merchantId) => {
        try {
            const response = await apiClient.get(`/merchants/${merchantId}/offers`);
            return response.data;
        }
        catch (error) {
            console.warn('Using mock merchant offers');
            return { offers: exports.mockOffers.slice(0, 3) };
        }
    },
    createOffer: async (offerData) => {
        try {
            const response = await apiClient.post('/offers', offerData);
            return response.data;
        }
        catch (error) {
            console.warn('Using mock create offer');
            return {
                id: `offer_${Date.now()}`,
                status: 'pending',
                ...offerData
            };
        }
    },
    updateOffer: async (offerId, offerData) => {
        try {
            const response = await apiClient.put(`/offers/${offerId}`, offerData);
            return response.data;
        }
        catch (error) {
            console.warn('Using mock update offer');
            return { success: true, ...offerData };
        }
    },
    deleteOffer: async (offerId) => {
        try {
            const response = await apiClient.delete(`/offers/${offerId}`);
            return response.data;
        }
        catch (error) {
            console.warn('Using mock delete offer');
            return { success: true };
        }
    },
    // Notification operations
    registerNotificationToken: async (token) => {
        try {
            const response = await apiClient.post('/notifications/register-token', { token });
            return response.data;
        }
        catch (error) {
            console.warn('Using mock register notification token');
            return { success: true };
        }
    },
    getUserNotificationPreferences: async (userId) => {
        try {
            const response = await apiClient.get(`/notifications/preferences/${userId}`);
            return response.data;
        }
        catch (error) {
            console.warn('Using mock notification preferences');
            return { optimalHour: 18 };
        }
    },
    getNearbyOffers: async (location) => {
        try {
            const response = await apiClient.get('/offers/nearby', {
                params: {
                    latitude: location.latitude,
                    longitude: location.longitude,
                    radius: location.radius || 5,
                },
            });
            return response.data;
        }
        catch (error) {
            console.warn('Using mock nearby offers');
            return exports.mockOffers.slice(0, 3);
        }
    },
    // Analytics operations
    getUserAnalytics: async () => {
        try {
            const response = await apiClient.get('/analytics/user');
            return response.data;
        }
        catch (error) {
            console.warn('Using mock user analytics');
            return {
                totalSpent: 150.99,
                totalOrders: 8,
                averageOrderValue: 18.87,
                favoriteCategories: [],
                loyaltyPoints: 150,
                tier: 'silver',
            };
        }
    },
    getMerchantAnalytics: async (period = '30d') => {
        try {
            const response = await apiClient.get('/analytics/merchant', {
                params: { period },
            });
            return response.data;
        }
        catch (error) {
            console.warn('Using mock merchant analytics');
            return {
                totalSales: 2500.99,
                totalOrders: 125,
                averageOrderValue: 20.01,
                conversionRate: 12.5,
                customerRetentionRate: 75.0,
            };
        }
    },
    // Support operations
    createTicket: async (ticketData) => {
        try {
            const response = await apiClient.post('/support/tickets', ticketData);
            return response.data;
        }
        catch (error) {
            console.warn('Using mock create ticket');
            return {
                id: `ticket_${Date.now()}`,
                status: 'open',
                ...ticketData,
            };
        }
    },
    getTickets: async () => {
        try {
            const response = await apiClient.get('/support/tickets');
            return response.data;
        }
        catch (error) {
            console.warn('Using mock tickets');
            return [];
        }
    },
    createChatSession: async (merchantId) => {
        try {
            const response = await apiClient.post('/support/chat/sessions', { merchantId });
            return response.data;
        }
        catch (error) {
            console.warn('Using mock chat session');
            return {
                id: `chat_${Date.now()}`,
                status: 'active',
            };
        }
    },
    sendChatMessage: async (sessionId, message, type = 'text') => {
        try {
            const response = await apiClient.post(`/support/chat/sessions/${sessionId}/messages`, {
                message,
                type,
            });
            return response.data;
        }
        catch (error) {
            console.warn('Using mock send chat message');
            return {
                id: `msg_${Date.now()}`,
                message,
                timestamp: new Date().toISOString(),
            };
        }
    },
};
exports.default = apiClient;
//# sourceMappingURL=client.js.map
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ENDPOINTS = void 0;
// API endpoint constants
exports.ENDPOINTS = {
    // Offers
    OFFERS: '/offers',
    OFFER_DETAIL: (id) => `/offers/${id}`,
    OFFER_REDEEM: (id) => `/offers/${id}/redeem`,
    // Merchants
    MERCHANTS: '/merchants',
    MERCHANT_DETAIL: (id) => `/merchants/${id}`,
    MERCHANT_BRANCHES: (id) => `/merchants/${id}/branches`,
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
};
//# sourceMappingURL=endpoints.js.map
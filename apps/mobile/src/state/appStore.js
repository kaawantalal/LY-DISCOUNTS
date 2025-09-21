"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.useAppActions = exports.useNetwork = exports.useNotifications = exports.useRedeem = exports.useFilters = exports.useOffers = exports.useUser = exports.useAppStore = void 0;
const zustand_1 = require("zustand");
const client_1 = require("../api/client");
// Initial state
const initialState = {
    user: {
        id: 'demo-user',
        locale: 'en',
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
        sort: 'distance',
    },
    redeem: {
        activeOfferId: undefined,
        tokenId: undefined,
        expiresAt: undefined,
        status: 'idle',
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
exports.useAppStore = (0, zustand_1.create)((set, get) => ({
    ...initialState,
    actions: {
        // User actions
        setLocale: (locale) => {
            set((state) => ({
                user: { ...state.user, locale },
            }));
        },
        toggleSaved: (id) => {
            set((state) => {
                const savedIds = state.user.savedIds.includes(id)
                    ? state.user.savedIds.filter(savedId => savedId !== id)
                    : [...state.user.savedIds, id];
                return {
                    user: { ...state.user, savedIds },
                };
            });
        },
        updateUser: (user) => {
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
                const response = await client_1.api.getOffers();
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
            }
            catch (error) {
                set((state) => ({
                    offers: {
                        ...state.offers,
                        loading: false,
                        error: 'Failed to load offers',
                    },
                }));
            }
        },
        fetchOffer: async (id) => {
            try {
                const offer = await client_1.api.getOffer(id);
                return offer;
            }
            catch (error) {
                console.warn('Failed to fetch offer:', error);
                return { ...client_1.mockOffer, id };
            }
        },
        loadMoreOffers: async () => {
            const { offers, filters } = get();
            if (offers.loading || !offers.hasMore)
                return;
            set((state) => ({
                offers: { ...state.offers, loading: true },
            }));
            try {
                const response = await client_1.api.getOffers({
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
            }
            catch (error) {
                set((state) => ({
                    offers: { ...state.offers, loading: false },
                }));
            }
        },
        refreshOffers: async () => {
            const { fetchHome } = get().actions;
            await fetchHome();
        },
        setFilters: (filters) => {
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
        startRedeem: async (id) => {
            set((state) => ({
                redeem: { ...state.redeem, activeOfferId: id, status: 'pending' },
            }));
            try {
                const response = await client_1.api.postRedeem(id);
                set((state) => ({
                    redeem: {
                        ...state.redeem,
                        tokenId: response.tokenId,
                        expiresAt: response.expiresAt,
                        status: 'pending',
                    },
                }));
            }
            catch (error) {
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
        setOnline: (online) => {
            set((state) => ({
                net: { ...state.net, online },
            }));
        },
        // Notifications actions
        fetchNotifications: async () => {
            try {
                const response = await client_1.api.getNotifications();
                set((state) => ({
                    notifications: {
                        ...state.notifications,
                        items: response.notifications || [],
                        unread: response.unread || 0,
                    },
                }));
            }
            catch (error) {
                console.warn('Failed to fetch notifications:', error);
            }
        },
        markAsRead: (id) => {
            set((state) => ({
                notifications: {
                    ...state.notifications,
                    items: state.notifications.items.map(item => item.id === id ? { ...item, read: true } : item),
                    unread: Math.max(0, state.notifications.unread - 1),
                },
            }));
        },
    },
}));
// Selectors for better performance
const useUser = () => (0, exports.useAppStore)((state) => state.user);
exports.useUser = useUser;
const useOffers = () => (0, exports.useAppStore)((state) => state.offers);
exports.useOffers = useOffers;
const useFilters = () => (0, exports.useAppStore)((state) => state.filters);
exports.useFilters = useFilters;
const useRedeem = () => (0, exports.useAppStore)((state) => state.redeem);
exports.useRedeem = useRedeem;
const useNotifications = () => (0, exports.useAppStore)((state) => state.notifications);
exports.useNotifications = useNotifications;
const useNetwork = () => (0, exports.useAppStore)((state) => state.net);
exports.useNetwork = useNetwork;
const useAppActions = () => (0, exports.useAppStore)((state) => state.actions);
exports.useAppActions = useAppActions;
//# sourceMappingURL=appStore.js.map
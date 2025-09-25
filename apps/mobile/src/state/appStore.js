"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.useSelection = exports.useRoots = exports.useTaxonomy = exports.useAppActions = exports.useNetwork = exports.useNotifications = exports.useOrders = exports.useCart = exports.useFilters = exports.useOffers = exports.useUser = exports.useAppStore = void 0;
const zustand_1 = require("zustand");
const client_1 = require("../api/client");
// Seed taxonomy data
const seedTaxonomy = {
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
        root: 'B2C',
        kind: null,
        categoryId: undefined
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
        // Cart actions
        fetchCart: async () => {
            set((state) => ({
                cart: { ...state.cart, loading: true, error: undefined },
            }));
            try {
                const response = await client_1.api.getCart();
                set((state) => ({
                    cart: {
                        ...state.cart,
                        items: response.items || [],
                        total: response.total || 0,
                        itemCount: response.itemCount || 0,
                        loading: false,
                    },
                }));
            }
            catch (error) {
                set((state) => ({
                    cart: {
                        ...state.cart,
                        loading: false,
                        error: 'Failed to load cart',
                    },
                }));
            }
        },
        addToCart: async (offerId, variantId, quantity = 1) => {
            try {
                await client_1.api.addToCart(offerId, variantId, quantity);
                // Refresh cart after adding
                const { fetchCart } = get().actions;
                await fetchCart();
            }
            catch (error) {
                console.warn('Failed to add to cart:', error);
            }
        },
        updateCartItem: async (itemId, quantity) => {
            try {
                await client_1.api.updateCartItem(itemId, quantity);
                // Refresh cart after updating
                const { fetchCart } = get().actions;
                await fetchCart();
            }
            catch (error) {
                console.warn('Failed to update cart item:', error);
            }
        },
        removeFromCart: async (itemId) => {
            try {
                await client_1.api.removeFromCart(itemId);
                // Refresh cart after removing
                const { fetchCart } = get().actions;
                await fetchCart();
            }
            catch (error) {
                console.warn('Failed to remove from cart:', error);
            }
        },
        clearCart: async () => {
            try {
                await client_1.api.clearCart();
                set((state) => ({
                    cart: {
                        items: [],
                        total: 0,
                        itemCount: 0,
                        loading: false,
                        error: undefined,
                    },
                }));
            }
            catch (error) {
                console.warn('Failed to clear cart:', error);
            }
        },
        // Order actions
        createOrder: async (items, fulfillment) => {
            set((state) => ({
                orders: { ...state.orders, loading: true, error: undefined },
            }));
            try {
                const response = await client_1.api.createOrder({ items, fulfillment });
                set((state) => ({
                    orders: {
                        ...state.orders,
                        currentOrder: response,
                        loading: false,
                    },
                }));
                return response;
            }
            catch (error) {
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
        startPayment: async (orderId) => {
            try {
                const response = await client_1.api.createPaymentIntent({ orderId });
                return response;
            }
            catch (error) {
                console.error('Failed to start payment:', error);
                throw error;
            }
        },
        pollOrder: async (orderId) => {
            try {
                const order = await client_1.api.getOrder(orderId);
                set((state) => ({
                    orders: {
                        ...state.orders,
                        currentOrder: order,
                    },
                }));
            }
            catch (error) {
                console.error('Failed to poll order:', error);
            }
        },
        cancelOrder: async (orderId, reason) => {
            set((state) => ({
                orders: { ...state.orders, loading: true, error: undefined },
            }));
            try {
                const response = await client_1.api.cancelOrder(orderId, { reason });
                set((state) => ({
                    orders: {
                        ...state.orders,
                        currentOrder: response,
                        loading: false,
                    },
                }));
            }
            catch (error) {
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
        fetchOrder: async (orderId) => {
            set((state) => ({
                orders: { ...state.orders, loading: true, error: undefined },
            }));
            try {
                const response = await client_1.api.getOrder(orderId);
                set((state) => ({
                    orders: {
                        ...state.orders,
                        currentOrder: response,
                        loading: false,
                    },
                }));
            }
            catch (error) {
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
                        status: 'delivered',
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
            }
            catch (error) {
                set((state) => ({
                    orders: {
                        ...state.orders,
                        loading: false,
                        error: 'Failed to fetch orders',
                    },
                }));
            }
        },
        initiatePayment: async (orderId) => {
            try {
                const response = await client_1.api.initiatePayment(orderId);
                return response.paymentUrl;
            }
            catch (error) {
                console.warn('Failed to initiate payment:', error);
                throw error;
            }
        },
        // Redemption actions
        createRedemption: async (offerId, storeId) => {
            set((state) => ({
                redemption: { ...state.redemption, loading: true, error: undefined },
            }));
            try {
                const response = await client_1.api.createRedemption(offerId, { storeId });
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
            }
            catch (error) {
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
        // Category actions
        setRoot: (root) => {
            set((state) => ({
                selection: {
                    root,
                    kind: null,
                    categoryId: undefined,
                },
            }));
        },
        setKind: (kind) => {
            set((state) => ({
                selection: {
                    ...state.selection,
                    kind,
                    categoryId: undefined,
                },
            }));
        },
        selectCategory: (id) => {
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
const useUser = () => (0, exports.useAppStore)((state) => state.user);
exports.useUser = useUser;
const useOffers = () => (0, exports.useAppStore)((state) => state.offers);
exports.useOffers = useOffers;
const useFilters = () => (0, exports.useAppStore)((state) => state.filters);
exports.useFilters = useFilters;
const useCart = () => (0, exports.useAppStore)((state) => state.cart);
exports.useCart = useCart;
const useOrders = () => (0, exports.useAppStore)((state) => state.orders);
exports.useOrders = useOrders;
const useNotifications = () => (0, exports.useAppStore)((state) => state.notifications);
exports.useNotifications = useNotifications;
const useNetwork = () => (0, exports.useAppStore)((state) => state.net);
exports.useNetwork = useNetwork;
const useAppActions = () => (0, exports.useAppStore)((state) => state.actions);
exports.useAppActions = useAppActions;
const useTaxonomy = () => (0, exports.useAppStore)((state) => state.taxonomy);
exports.useTaxonomy = useTaxonomy;
const useRoots = () => (0, exports.useAppStore)((state) => state.roots);
exports.useRoots = useRoots;
const useSelection = () => (0, exports.useAppStore)((state) => state.selection);
exports.useSelection = useSelection;
//# sourceMappingURL=appStore.js.map
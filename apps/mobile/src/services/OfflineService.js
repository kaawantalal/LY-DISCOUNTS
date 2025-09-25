"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.OfflineService = void 0;
const async_storage_1 = __importDefault(require("@react-native-async-storage/async-storage"));
const netinfo_1 = __importDefault(require("@react-native-community/netinfo"));
const appStore_1 = require("../state/appStore");
class OfflineService {
    static instance;
    networkState = 'online';
    syncInProgress = false;
    syncInterval = null;
    static getInstance() {
        if (!OfflineService.instance) {
            OfflineService.instance = new OfflineService();
        }
        return OfflineService.instance;
    }
    async initialize() {
        // Set up network state monitoring
        netinfo_1.default.addEventListener(state => {
            this.handleNetworkChange(state.isConnected, state.isInternetReachable);
        });
        // Load cached data
        await this.loadCachedData();
        // Set up periodic sync
        this.setupPeriodicSync();
        // Process pending actions
        await this.processPendingActions();
    }
    async cacheCriticalData() {
        try {
            const store = appStore_1.useAppStore.getState();
            // Cache popular offers
            const popularOffers = await this.getPopularOffers();
            await async_storage_1.default.setItem('cached_offers', JSON.stringify(popularOffers));
            // Cache user's saved offers
            await async_storage_1.default.setItem('cached_saved_offers', JSON.stringify(store.user.savedIds));
            // Cache user's cart
            await async_storage_1.default.setItem('cached_cart', JSON.stringify(store.cart));
            // Cache categories
            await async_storage_1.default.setItem('cached_categories', JSON.stringify(store.taxonomy));
            console.log('Critical data cached successfully');
        }
        catch (error) {
            console.error('Failed to cache critical data:', error);
        }
    }
    async queueAction(action) {
        try {
            const pendingActions = await this.getPendingActions();
            pendingActions.push(action);
            await async_storage_1.default.setItem('pending_actions', JSON.stringify(pendingActions));
            console.log(`Action queued: ${action.type}`);
        }
        catch (error) {
            console.error('Failed to queue action:', error);
        }
    }
    async syncWhenOnline() {
        if (this.syncInProgress || this.networkState !== 'online') {
            return;
        }
        this.syncInProgress = true;
        console.log('Starting sync process...');
        try {
            // Process pending actions
            await this.processPendingActions();
            // Update cached data
            await this.updateCachedData();
            // Clear old cached data
            await this.cleanupOldCache();
            // Update last sync time
            await async_storage_1.default.setItem('last_sync_time', new Date().toISOString());
            console.log('Sync completed successfully');
        }
        catch (error) {
            console.error('Sync failed:', error);
        }
        finally {
            this.syncInProgress = false;
        }
    }
    handleNetworkChange(isConnected, isInternetReachable) {
        const previousState = this.networkState;
        if (isConnected && isInternetReachable) {
            this.networkState = 'online';
        }
        else if (isConnected && !isInternetReachable) {
            this.networkState = 'poor';
        }
        else {
            this.networkState = 'offline';
        }
        // Notify app of network change
        const store = appStore_1.useAppStore.getState();
        store.actions.setOnline(this.networkState === 'online');
        // If connection restored, start sync
        if (previousState !== 'online' && this.networkState === 'online') {
            this.syncWhenOnline();
        }
        console.log(`Network state changed: ${this.networkState}`);
    }
    async processPendingActions() {
        const pendingActions = await this.getPendingActions();
        for (const action of pendingActions) {
            try {
                await this.executePendingAction(action);
                await this.removePendingAction(action.id);
            }
            catch (error) {
                console.error(`Failed to execute action ${action.id}:`, error);
                // Increment retry count
                action.retryCount++;
                if (action.retryCount >= action.maxRetries) {
                    await this.removePendingAction(action.id);
                    console.log(`Action ${action.id} exceeded max retries, removing`);
                }
                else {
                    await this.updatePendingAction(action);
                }
            }
        }
    }
    async executePendingAction(action) {
        const store = appStore_1.useAppStore.getState();
        switch (action.type) {
            case 'add_to_cart':
                await store.actions.addToCart(action.data.offerId, action.data.variantId, action.data.quantity);
                break;
            case 'create_order':
                await store.actions.createOrder(action.data);
                break;
            case 'update_profile':
                await store.actions.updateUser(action.data);
                break;
            case 'save_offer':
                store.actions.toggleSaved(action.data.offerId);
                break;
            default:
                throw new Error(`Unknown action type: ${action.type}`);
        }
    }
    async getOfflineOffers() {
        try {
            const cachedOffers = await async_storage_1.default.getItem('cached_offers');
            return cachedOffers ? JSON.parse(cachedOffers) : [];
        }
        catch (error) {
            console.error('Failed to get offline offers:', error);
            return [];
        }
    }
    async getOfflineCart() {
        try {
            const cachedCart = await async_storage_1.default.getItem('cached_cart');
            return cachedCart ? JSON.parse(cachedCart) : { items: [], total: 0, itemCount: 0 };
        }
        catch (error) {
            console.error('Failed to get offline cart:', error);
            return { items: [], total: 0, itemCount: 0 };
        }
    }
    async isDataStale() {
        try {
            const lastSyncTime = await async_storage_1.default.getItem('last_sync_time');
            if (!lastSyncTime)
                return true;
            const lastSync = new Date(lastSyncTime);
            const now = new Date();
            const hoursSinceSync = (now.getTime() - lastSync.getTime()) / (1000 * 60 * 60);
            return hoursSinceSync > 24; // Consider stale after 24 hours
        }
        catch (error) {
            return true;
        }
    }
    async getPendingActions() {
        try {
            const pendingActions = await async_storage_1.default.getItem('pending_actions');
            return pendingActions ? JSON.parse(pendingActions) : [];
        }
        catch (error) {
            return [];
        }
    }
    async removePendingAction(actionId) {
        const pendingActions = await this.getPendingActions();
        const filtered = pendingActions.filter(action => action.id !== actionId);
        await async_storage_1.default.setItem('pending_actions', JSON.stringify(filtered));
    }
    async updatePendingAction(action) {
        const pendingActions = await this.getPendingActions();
        const index = pendingActions.findIndex(a => a.id === action.id);
        if (index !== -1) {
            pendingActions[index] = action;
            await async_storage_1.default.setItem('pending_actions', JSON.stringify(pendingActions));
        }
    }
    async loadCachedData() {
        // Load cached data into app state
        const store = appStore_1.useAppStore.getState();
        try {
            const cachedOffers = await this.getOfflineOffers();
            const cachedCart = await this.getOfflineCart();
            // Update app state with cached data
            // store.actions.setOfflineData({ offers: cachedOffers, cart: cachedCart });
        }
        catch (error) {
            console.error('Failed to load cached data:', error);
        }
    }
    async updateCachedData() {
        // Update cached data with latest from server
        await this.cacheCriticalData();
    }
    async cleanupOldCache() {
        // Remove cached data older than 7 days
        const keys = await async_storage_1.default.getAllKeys();
        const cacheKeys = keys.filter(key => key.startsWith('cached_'));
        for (const key of cacheKeys) {
            const timestamp = await async_storage_1.default.getItem(`${key}_timestamp`);
            if (timestamp) {
                const cacheTime = new Date(timestamp);
                const now = new Date();
                const daysSinceCache = (now.getTime() - cacheTime.getTime()) / (1000 * 60 * 60 * 24);
                if (daysSinceCache > 7) {
                    await async_storage_1.default.removeItem(key);
                    await async_storage_1.default.removeItem(`${key}_timestamp`);
                }
            }
        }
    }
    async getPopularOffers() {
        // Get popular offers from server or local storage
        try {
            // This would be replaced with actual API call
            // const response = await api.getOffers({ sort: 'popularity', limit: 50 });
            // return response.offers || response;
            // For now, return cached offers
            const cached = await async_storage_1.default.getItem('cached_offers');
            return cached ? JSON.parse(cached) : [];
        }
        catch (error) {
            // Fallback to cached offers
            const cached = await async_storage_1.default.getItem('cached_offers');
            return cached ? JSON.parse(cached) : [];
        }
    }
    setupPeriodicSync() {
        // Sync every 30 minutes when online
        this.syncInterval = setInterval(() => {
            if (this.networkState === 'online' && !this.syncInProgress) {
                this.syncWhenOnline();
            }
        }, 30 * 60 * 1000); // 30 minutes
    }
}
exports.OfflineService = OfflineService;
//# sourceMappingURL=OfflineService.js.map
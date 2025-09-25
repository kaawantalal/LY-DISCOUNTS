import AsyncStorage from '@react-native-async-storage/async-storage';
import NetInfo from '@react-native-community/netinfo';
import { useAppStore } from '../state/appStore';

export interface OfflineState {
  cachedOffers: any[];
  pendingActions: PendingAction[];
  lastSyncTime: Date;
  networkStatus: 'online' | 'offline' | 'poor';
  syncInProgress: boolean;
}

export interface PendingAction {
  id: string;
  type: 'add_to_cart' | 'create_order' | 'update_profile' | 'save_offer';
  data: any;
  timestamp: Date;
  retryCount: number;
  maxRetries: number;
}

export class OfflineService {
  private static instance: OfflineService;
  private networkState: 'online' | 'offline' | 'poor' = 'online';
  private syncInProgress = false;
  private syncInterval: NodeJS.Timeout | null = null;

  static getInstance(): OfflineService {
    if (!OfflineService.instance) {
      OfflineService.instance = new OfflineService();
    }
    return OfflineService.instance;
  }

  async initialize(): Promise<void> {
    // Set up network state monitoring
    NetInfo.addEventListener(state => {
      this.handleNetworkChange(state.isConnected, state.isInternetReachable);
    });

    // Load cached data
    await this.loadCachedData();
    
    // Set up periodic sync
    this.setupPeriodicSync();
    
    // Process pending actions
    await this.processPendingActions();
  }

  async cacheCriticalData(): Promise<void> {
    try {
      const store = useAppStore.getState();
      
      // Cache popular offers
      const popularOffers = await this.getPopularOffers();
      await AsyncStorage.setItem(
        'cached_offers',
        JSON.stringify(popularOffers)
      );

      // Cache user's saved offers
      await AsyncStorage.setItem(
        'cached_saved_offers',
        JSON.stringify(store.user.savedIds)
      );

      // Cache user's cart
      await AsyncStorage.setItem(
        'cached_cart',
        JSON.stringify(store.cart)
      );

      // Cache categories
      await AsyncStorage.setItem(
        'cached_categories',
        JSON.stringify(store.taxonomy)
      );

      console.log('Critical data cached successfully');
    } catch (error) {
      console.error('Failed to cache critical data:', error);
    }
  }

  async queueAction(action: PendingAction): Promise<void> {
    try {
      const pendingActions = await this.getPendingActions();
      pendingActions.push(action);
      
      await AsyncStorage.setItem(
        'pending_actions',
        JSON.stringify(pendingActions)
      );

      console.log(`Action queued: ${action.type}`);
    } catch (error) {
      console.error('Failed to queue action:', error);
    }
  }

  async syncWhenOnline(): Promise<void> {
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
      await AsyncStorage.setItem('last_sync_time', new Date().toISOString());
      
      console.log('Sync completed successfully');
    } catch (error) {
      console.error('Sync failed:', error);
    } finally {
      this.syncInProgress = false;
    }
  }

  private handleNetworkChange(isConnected: boolean | null, isInternetReachable: boolean | null): void {
    const previousState = this.networkState;
    
    if (isConnected && isInternetReachable) {
      this.networkState = 'online';
    } else if (isConnected && !isInternetReachable) {
      this.networkState = 'poor';
    } else {
      this.networkState = 'offline';
    }

    // Notify app of network change
    const store = useAppStore.getState();
    store.actions.setOnline(this.networkState === 'online');

    // If connection restored, start sync
    if (previousState !== 'online' && this.networkState === 'online') {
      this.syncWhenOnline();
    }

    console.log(`Network state changed: ${this.networkState}`);
  }

  private async processPendingActions(): Promise<void> {
    const pendingActions = await this.getPendingActions();
    
    for (const action of pendingActions) {
      try {
        await this.executePendingAction(action);
        await this.removePendingAction(action.id);
      } catch (error) {
        console.error(`Failed to execute action ${action.id}:`, error);
        
        // Increment retry count
        action.retryCount++;
        if (action.retryCount >= action.maxRetries) {
          await this.removePendingAction(action.id);
          console.log(`Action ${action.id} exceeded max retries, removing`);
        } else {
          await this.updatePendingAction(action);
        }
      }
    }
  }

  private async executePendingAction(action: PendingAction): Promise<void> {
    const store = useAppStore.getState();
    
    switch (action.type) {
      case 'add_to_cart':
        await store.actions.addToCart(
          action.data.offerId,
          action.data.variantId,
          action.data.quantity
        );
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

  async getOfflineOffers(): Promise<any[]> {
    try {
      const cachedOffers = await AsyncStorage.getItem('cached_offers');
      return cachedOffers ? JSON.parse(cachedOffers) : [];
    } catch (error) {
      console.error('Failed to get offline offers:', error);
      return [];
    }
  }

  async getOfflineCart(): Promise<any> {
    try {
      const cachedCart = await AsyncStorage.getItem('cached_cart');
      return cachedCart ? JSON.parse(cachedCart) : { items: [], total: 0, itemCount: 0 };
    } catch (error) {
      console.error('Failed to get offline cart:', error);
      return { items: [], total: 0, itemCount: 0 };
    }
  }

  async isDataStale(): Promise<boolean> {
    try {
      const lastSyncTime = await AsyncStorage.getItem('last_sync_time');
      if (!lastSyncTime) return true;
      
      const lastSync = new Date(lastSyncTime);
      const now = new Date();
      const hoursSinceSync = (now.getTime() - lastSync.getTime()) / (1000 * 60 * 60);
      
      return hoursSinceSync > 24; // Consider stale after 24 hours
    } catch (error) {
      return true;
    }
  }

  private async getPendingActions(): Promise<PendingAction[]> {
    try {
      const pendingActions = await AsyncStorage.getItem('pending_actions');
      return pendingActions ? JSON.parse(pendingActions) : [];
    } catch (error) {
      return [];
    }
  }

  private async removePendingAction(actionId: string): Promise<void> {
    const pendingActions = await this.getPendingActions();
    const filtered = pendingActions.filter(action => action.id !== actionId);
    await AsyncStorage.setItem('pending_actions', JSON.stringify(filtered));
  }

  private async updatePendingAction(action: PendingAction): Promise<void> {
    const pendingActions = await this.getPendingActions();
    const index = pendingActions.findIndex(a => a.id === action.id);
    if (index !== -1) {
      pendingActions[index] = action;
      await AsyncStorage.setItem('pending_actions', JSON.stringify(pendingActions));
    }
  }

  private async loadCachedData(): Promise<void> {
    // Load cached data into app state
    const store = useAppStore.getState();
    
    try {
      const cachedOffers = await this.getOfflineOffers();
      const cachedCart = await this.getOfflineCart();
      
      // Update app state with cached data
      // store.actions.setOfflineData({ offers: cachedOffers, cart: cachedCart });
    } catch (error) {
      console.error('Failed to load cached data:', error);
    }
  }

  private async updateCachedData(): Promise<void> {
    // Update cached data with latest from server
    await this.cacheCriticalData();
  }

  private async cleanupOldCache(): Promise<void> {
    // Remove cached data older than 7 days
    const keys = await AsyncStorage.getAllKeys();
    const cacheKeys = keys.filter(key => key.startsWith('cached_'));
    
    for (const key of cacheKeys) {
      const timestamp = await AsyncStorage.getItem(`${key}_timestamp`);
      if (timestamp) {
        const cacheTime = new Date(timestamp);
        const now = new Date();
        const daysSinceCache = (now.getTime() - cacheTime.getTime()) / (1000 * 60 * 60 * 24);
        
        if (daysSinceCache > 7) {
          await AsyncStorage.removeItem(key);
          await AsyncStorage.removeItem(`${key}_timestamp`);
        }
      }
    }
  }

  private async getPopularOffers(): Promise<any[]> {
    // Get popular offers from server or local storage
    try {
      // This would be replaced with actual API call
      // const response = await api.getOffers({ sort: 'popularity', limit: 50 });
      // return response.offers || response;
      
      // For now, return cached offers
      const cached = await AsyncStorage.getItem('cached_offers');
      return cached ? JSON.parse(cached) : [];
    } catch (error) {
      // Fallback to cached offers
      const cached = await AsyncStorage.getItem('cached_offers');
      return cached ? JSON.parse(cached) : [];
    }
  }

  private setupPeriodicSync(): void {
    // Sync every 30 minutes when online
    this.syncInterval = setInterval(() => {
      if (this.networkState === 'online' && !this.syncInProgress) {
        this.syncWhenOnline();
      }
    }, 30 * 60 * 1000); // 30 minutes
  }
}





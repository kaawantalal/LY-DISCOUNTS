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
export declare class OfflineService {
    private static instance;
    private networkState;
    private syncInProgress;
    private syncInterval;
    static getInstance(): OfflineService;
    initialize(): Promise<void>;
    cacheCriticalData(): Promise<void>;
    queueAction(action: PendingAction): Promise<void>;
    syncWhenOnline(): Promise<void>;
    private handleNetworkChange;
    private processPendingActions;
    private executePendingAction;
    getOfflineOffers(): Promise<any[]>;
    getOfflineCart(): Promise<any>;
    isDataStale(): Promise<boolean>;
    private getPendingActions;
    private removePendingAction;
    private updatePendingAction;
    private loadCachedData;
    private updateCachedData;
    private cleanupOldCache;
    private getPopularOffers;
    private setupPeriodicSync;
}
//# sourceMappingURL=OfflineService.d.ts.map
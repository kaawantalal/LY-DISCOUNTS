export interface NotificationPayload {
    type: 'deal' | 'order' | 'location' | 'loyalty' | 'general';
    offerId?: string;
    orderId?: string;
    merchantId?: string;
    deepLink?: string;
    priority: 'high' | 'normal' | 'low';
}
export declare class NotificationService {
    private static instance;
    private isInitialized;
    private notificationToken;
    static getInstance(): NotificationService;
    initialize(): Promise<void>;
    private registerToken;
    scheduleOptimalNotification(notification: NotificationPayload, userId: string): Promise<void>;
    setupLocationBasedNotifications(): Promise<void>;
    setupOrderNotifications(orderId: string): Promise<void>;
    private calculateOptimalTime;
    private getLocalizedTitle;
    private getLocalizedBody;
    private getCurrentLocale;
}
//# sourceMappingURL=NotificationService.d.ts.map
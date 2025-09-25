"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
exports.NotificationService = void 0;
const expo_notifications_1 = require("expo-notifications");
const Device = __importStar(require("expo-device"));
const client_1 = require("../api/client");
class NotificationService {
    static instance;
    isInitialized = false;
    notificationToken = null;
    static getInstance() {
        if (!NotificationService.instance) {
            NotificationService.instance = new NotificationService();
        }
        return NotificationService.instance;
    }
    async initialize() {
        if (this.isInitialized)
            return;
        // Configure notification behavior
        expo_notifications_1.Notifications.setNotificationHandler({
            handleNotification: async (notification) => ({
                shouldShowAlert: true,
                shouldPlaySound: true,
                shouldSetBadge: true,
            }),
        });
        // Request permissions
        const { status: existingStatus } = await expo_notifications_1.Notifications.getPermissionsAsync();
        let finalStatus = existingStatus;
        if (existingStatus !== 'granted') {
            const { status } = await expo_notifications_1.Notifications.requestPermissionsAsync();
            finalStatus = status;
        }
        if (finalStatus !== 'granted') {
            throw new Error('Notification permissions not granted');
        }
        // Get push token
        if (Device.isDevice) {
            const token = await expo_notifications_1.Notifications.getExpoPushTokenAsync({
                projectId: 'your-expo-project-id',
            });
            this.notificationToken = token.data;
            await this.registerToken(token.data);
        }
        this.isInitialized = true;
    }
    async registerToken(token) {
        try {
            await client_1.api.registerNotificationToken(token);
        }
        catch (error) {
            console.error('Failed to register notification token:', error);
        }
    }
    async scheduleOptimalNotification(notification, userId) {
        try {
            const userBehavior = await client_1.api.getUserNotificationPreferences(userId);
            const optimalTime = this.calculateOptimalTime(userBehavior);
            await expo_notifications_1.Notifications.scheduleNotificationAsync({
                content: {
                    title: this.getLocalizedTitle(notification),
                    body: this.getLocalizedBody(notification),
                    data: notification,
                    sound: notification.priority === 'high' ? 'default' : 'default',
                },
                trigger: optimalTime ? { date: optimalTime } : null,
            });
        }
        catch (error) {
            console.error('Failed to schedule notification:', error);
        }
    }
    async setupLocationBasedNotifications() {
        const { Location } = require('expo-location');
        const { status } = await Location.requestForegroundPermissionsAsync();
        if (status !== 'granted')
            return;
        // Set up geofencing for nearby deals
        const location = await Location.getCurrentPositionAsync({});
        const nearbyOffers = await client_1.api.getNearbyOffers({
            latitude: location.coords.latitude,
            longitude: location.coords.longitude,
            radius: 5, // 5km radius
        });
        if (nearbyOffers.length > 0) {
            await this.scheduleOptimalNotification({
                type: 'location',
                offerId: nearbyOffers[0].id,
                merchantId: nearbyOffers[0].merchantId,
                priority: 'normal',
            }, 'current-user');
        }
    }
    async setupOrderNotifications(orderId) {
        const orderStatuses = ['confirmed', 'processing', 'shipped', 'delivered'];
        for (const status of orderStatuses) {
            await this.scheduleOptimalNotification({
                type: 'order',
                orderId,
                priority: 'high',
            }, 'current-user');
        }
    }
    calculateOptimalTime(userBehavior) {
        // AI-powered optimal timing based on user engagement patterns
        const now = new Date();
        const userOptimalHour = userBehavior.optimalHour || 18; // 6 PM default
        const optimalTime = new Date(now);
        optimalTime.setHours(userOptimalHour, 0, 0, 0);
        if (optimalTime <= now) {
            optimalTime.setDate(optimalTime.getDate() + 1);
        }
        return optimalTime;
    }
    getLocalizedTitle(notification) {
        const titles = {
            en: {
                deal: 'Hot Deal Available!',
                order: 'Order Update',
                location: 'Deals Near You',
                loyalty: 'Loyalty Reward',
                general: 'LY Discounts'
            },
            ar: {
                deal: 'عرض ساخن متاح!',
                order: 'تحديث الطلب',
                location: 'عروض قريبة منك',
                loyalty: 'مكافأة الولاء',
                general: 'ليبي ديسكونتس'
            }
        };
        return titles[this.getCurrentLocale()][notification.type];
    }
    getLocalizedBody(notification) {
        // Implementation for localized notification bodies
        // This would fetch from your i18n system
        return 'Check out this amazing offer!';
    }
    getCurrentLocale() {
        // Get from your app state or i18n system
        return 'en';
    }
}
exports.NotificationService = NotificationService;
//# sourceMappingURL=NotificationService.js.map
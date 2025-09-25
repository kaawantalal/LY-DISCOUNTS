import { Notifications } from 'expo-notifications';
import * as Device from 'expo-device';
import { Platform } from 'react-native';
import { api } from '../api/client';

export interface NotificationPayload {
  type: 'deal' | 'order' | 'location' | 'loyalty' | 'general';
  offerId?: string;
  orderId?: string;
  merchantId?: string;
  deepLink?: string;
  priority: 'high' | 'normal' | 'low';
}

export class NotificationService {
  private static instance: NotificationService;
  private isInitialized = false;
  private notificationToken: string | null = null;

  static getInstance(): NotificationService {
    if (!NotificationService.instance) {
      NotificationService.instance = new NotificationService();
    }
    return NotificationService.instance;
  }

  async initialize(): Promise<void> {
    if (this.isInitialized) return;

    // Configure notification behavior
    Notifications.setNotificationHandler({
      handleNotification: async (notification) => ({
        shouldShowAlert: true,
        shouldPlaySound: true,
        shouldSetBadge: true,
      }),
    });

    // Request permissions
    const { status: existingStatus } = await Notifications.getPermissionsAsync();
    let finalStatus = existingStatus;

    if (existingStatus !== 'granted') {
      const { status } = await Notifications.requestPermissionsAsync();
      finalStatus = status;
    }

    if (finalStatus !== 'granted') {
      throw new Error('Notification permissions not granted');
    }

    // Get push token
    if (Device.isDevice) {
      const token = await Notifications.getExpoPushTokenAsync({
        projectId: 'your-expo-project-id',
      });
      this.notificationToken = token.data;
      await this.registerToken(token.data);
    }

    this.isInitialized = true;
  }

  private async registerToken(token: string): Promise<void> {
    try {
      await api.registerNotificationToken(token);
    } catch (error) {
      console.error('Failed to register notification token:', error);
    }
  }

  async scheduleOptimalNotification(
    notification: NotificationPayload,
    userId: string
  ): Promise<void> {
    try {
      const userBehavior = await api.getUserNotificationPreferences(userId);
      const optimalTime = this.calculateOptimalTime(userBehavior);
      
      await Notifications.scheduleNotificationAsync({
        content: {
          title: this.getLocalizedTitle(notification),
          body: this.getLocalizedBody(notification),
          data: notification,
          sound: notification.priority === 'high' ? 'default' : 'default',
        },
        trigger: optimalTime ? { date: optimalTime } : null,
      });
    } catch (error) {
      console.error('Failed to schedule notification:', error);
    }
  }

  async setupLocationBasedNotifications(): Promise<void> {
    const { Location } = require('expo-location');
    
    const { status } = await Location.requestForegroundPermissionsAsync();
    if (status !== 'granted') return;

    // Set up geofencing for nearby deals
    const location = await Location.getCurrentPositionAsync({});
    const nearbyOffers = await api.getNearbyOffers({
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

  async setupOrderNotifications(orderId: string): Promise<void> {
    const orderStatuses = ['confirmed', 'processing', 'shipped', 'delivered'];
    
    for (const status of orderStatuses) {
      await this.scheduleOptimalNotification({
        type: 'order',
        orderId,
        priority: 'high',
      }, 'current-user');
    }
  }

  private calculateOptimalTime(userBehavior: any): Date | null {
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

  private getLocalizedTitle(notification: NotificationPayload): string {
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

  private getLocalizedBody(notification: NotificationPayload): string {
    // Implementation for localized notification bodies
    // This would fetch from your i18n system
    return 'Check out this amazing offer!';
  }

  private getCurrentLocale(): 'en' | 'ar' {
    // Get from your app state or i18n system
    return 'en';
  }
}





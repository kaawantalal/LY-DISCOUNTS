"use strict";
// Analytics tracking utility
// In a real app, this would integrate with Firebase Analytics, Mixpanel, etc.
Object.defineProperty(exports, "__esModule", { value: true });
exports.EVENTS = exports.trackUser = exports.trackScreen = exports.track = exports.analytics = void 0;
class Analytics {
    events = [];
    isEnabled = __DEV__ ? false : true; // Disable in development
    track(name, properties) {
        if (!this.isEnabled) {
            console.log(`[Analytics] ${name}`, properties);
            return;
        }
        const event = {
            name,
            properties,
            timestamp: Date.now(),
        };
        this.events.push(event);
        // In a real app, you would send this to your analytics service
        console.log(`[Analytics] ${name}`, properties);
        // Example: Firebase Analytics
        // firebase.analytics().logEvent(name, properties);
        // Example: Mixpanel
        // mixpanel.track(name, properties);
    }
    // Screen tracking
    screen(name, properties) {
        this.track('screen_view', {
            screen_name: name,
            ...properties,
        });
    }
    // User properties
    setUserProperties(properties) {
        if (!this.isEnabled)
            return;
        console.log('[Analytics] User properties:', properties);
        // Example: Firebase Analytics
        // Object.entries(properties).forEach(([key, value]) => {
        //   firebase.analytics().setUserProperty(key, String(value));
        // });
    }
    // User identification
    identify(userId, properties) {
        if (!this.isEnabled)
            return;
        console.log('[Analytics] Identify user:', userId, properties);
        // Example: Firebase Analytics
        // firebase.analytics().setUserId(userId);
        // if (properties) {
        //   this.setUserProperties(properties);
        // }
    }
    // Reset user data
    reset() {
        if (!this.isEnabled)
            return;
        console.log('[Analytics] Reset user data');
        // Example: Firebase Analytics
        // firebase.analytics().resetAnalyticsData();
    }
    // Get events for debugging
    getEvents() {
        return [...this.events];
    }
    // Clear events
    clearEvents() {
        this.events = [];
    }
}
// Create singleton instance
exports.analytics = new Analytics();
// Convenience functions for common events
const track = (name, properties) => {
    exports.analytics.track(name, properties);
};
exports.track = track;
const trackScreen = (name, properties) => {
    exports.analytics.screen(name, properties);
};
exports.trackScreen = trackScreen;
const trackUser = (userId, properties) => {
    exports.analytics.identify(userId, properties);
};
exports.trackUser = trackUser;
// Predefined event names for consistency
exports.EVENTS = {
    // App events
    APP_OPEN: 'app_open',
    APP_BACKGROUND: 'app_background',
    APP_FOREGROUND: 'app_foreground',
    // Navigation events
    TAB_SWITCH: 'tab_switch',
    SCREEN_VIEW: 'screen_view',
    // Offer events
    OFFER_VIEW: 'offer_view',
    OFFER_SAVE: 'offer_save',
    OFFER_UNSAVE: 'offer_unsave',
    OFFER_SHARE: 'offer_share',
    ADD_TO_CART: 'add_to_cart',
    REMOVE_FROM_CART: 'remove_from_cart',
    // Search events
    SEARCH_QUERY: 'search_query',
    SEARCH_FILTER: 'search_filter',
    SEARCH_RESULT: 'search_result',
    // Map events
    MAP_VIEW: 'map_view',
    MAP_PIN_TAP: 'map_pin_tap',
    MAP_LOCATION_UPDATE: 'map_location_update',
    // Profile events
    PROFILE_EDIT: 'profile_edit',
    LANGUAGE_CHANGE: 'language_change',
    NOTIFICATION_TOGGLE: 'notification_toggle',
    // Category events
    CATEGORY_ROOT_CHANGE: 'category_root_change',
    CATEGORY_KIND_CHANGE: 'category_kind_change',
    CATEGORY_SELECT: 'category_select',
    CATEGORY_CLEAR: 'category_clear',
    // Order events
    ORDER_CREATE: 'order_create',
    ORDER_UPDATE: 'order_update',
    PAYMENT_INITIATE: 'payment_initiate',
    PAYMENT_SUCCESS: 'payment_success',
    PAYMENT_FAILED: 'payment_failed',
    // Error events
    ERROR_NETWORK: 'error_network',
    ERROR_API: 'error_api',
    ERROR_CRASH: 'error_crash',
};
//# sourceMappingURL=track.js.map
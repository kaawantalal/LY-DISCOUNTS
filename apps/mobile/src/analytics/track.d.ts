interface AnalyticsEvent {
    name: string;
    properties?: Record<string, any>;
    timestamp?: number;
}
declare class Analytics {
    private events;
    private isEnabled;
    track(name: string, properties?: Record<string, any>): void;
    screen(name: string, properties?: Record<string, any>): void;
    setUserProperties(properties: Record<string, any>): void;
    identify(userId: string, properties?: Record<string, any>): void;
    reset(): void;
    getEvents(): AnalyticsEvent[];
    clearEvents(): void;
}
export declare const analytics: Analytics;
export declare const track: (name: string, properties?: Record<string, any>) => void;
export declare const trackScreen: (name: string, properties?: Record<string, any>) => void;
export declare const trackUser: (userId: string, properties?: Record<string, any>) => void;
export declare const EVENTS: {
    readonly APP_OPEN: "app_open";
    readonly APP_BACKGROUND: "app_background";
    readonly APP_FOREGROUND: "app_foreground";
    readonly TAB_SWITCH: "tab_switch";
    readonly SCREEN_VIEW: "screen_view";
    readonly OFFER_VIEW: "offer_view";
    readonly OFFER_SAVE: "offer_save";
    readonly OFFER_UNSAVE: "offer_unsave";
    readonly OFFER_SHARE: "offer_share";
    readonly ADD_TO_CART: "add_to_cart";
    readonly REMOVE_FROM_CART: "remove_from_cart";
    readonly SEARCH_QUERY: "search_query";
    readonly SEARCH_FILTER: "search_filter";
    readonly SEARCH_RESULT: "search_result";
    readonly MAP_VIEW: "map_view";
    readonly MAP_PIN_TAP: "map_pin_tap";
    readonly MAP_LOCATION_UPDATE: "map_location_update";
    readonly PROFILE_EDIT: "profile_edit";
    readonly LANGUAGE_CHANGE: "language_change";
    readonly NOTIFICATION_TOGGLE: "notification_toggle";
    readonly CATEGORY_ROOT_CHANGE: "category_root_change";
    readonly CATEGORY_KIND_CHANGE: "category_kind_change";
    readonly CATEGORY_SELECT: "category_select";
    readonly CATEGORY_CLEAR: "category_clear";
    readonly ORDER_CREATE: "order_create";
    readonly ORDER_UPDATE: "order_update";
    readonly PAYMENT_INITIATE: "payment_initiate";
    readonly PAYMENT_SUCCESS: "payment_success";
    readonly PAYMENT_FAILED: "payment_failed";
    readonly ERROR_NETWORK: "error_network";
    readonly ERROR_API: "error_api";
    readonly ERROR_CRASH: "error_crash";
};
export type EventName = typeof EVENTS[keyof typeof EVENTS];
export {};
//# sourceMappingURL=track.d.ts.map
export declare const LIBYA_PHONE_PREFIX = "+218";
export declare const LIBYA_TIMEZONE = "Africa/Tripoli";
export declare const LIBYA_CURRENCY = "LYD";
export declare const LIBYA_LOCALE = "ar-LY";
export declare const LIBYAN_CITIES: readonly [{
    readonly name: "طرابلس";
    readonly nameEn: "Tripoli";
    readonly lat: 32.8872;
    readonly lng: 13.1913;
}, {
    readonly name: "بنغازي";
    readonly nameEn: "Benghazi";
    readonly lat: 32.1165;
    readonly lng: 20.0686;
}, {
    readonly name: "مصراتة";
    readonly nameEn: "Misrata";
    readonly lat: 32.3743;
    readonly lng: 15.0919;
}, {
    readonly name: "الزاوية";
    readonly nameEn: "Zawiya";
    readonly lat: 32.7573;
    readonly lng: 12.7277;
}, {
    readonly name: "بايدا";
    readonly nameEn: "Bayda";
    readonly lat: 32.7569;
    readonly lng: 21.7574;
}, {
    readonly name: "توبرق";
    readonly nameEn: "Tobruk";
    readonly lat: 32.084;
    readonly lng: 23.9579;
}, {
    readonly name: "صبراتة";
    readonly nameEn: "Sabratha";
    readonly lat: 32.7932;
    readonly lng: 12.4892;
}, {
    readonly name: "سرت";
    readonly nameEn: "Sirte";
    readonly lat: 31.2089;
    readonly lng: 16.5887;
}, {
    readonly name: "غات";
    readonly nameEn: "Ghat";
    readonly lat: 24.9647;
    readonly lng: 10.1803;
}, {
    readonly name: "سبها";
    readonly nameEn: "Sabha";
    readonly lat: 27.0377;
    readonly lng: 14.4283;
}];
export declare const DEFAULT_LOCATION: {
    lat: number;
    lng: number;
    city: string;
    cityEn: string;
};
export declare const MAX_SEARCH_RADIUS_KM = 50;
export declare const DEFAULT_SEARCH_RADIUS_KM = 10;
export declare const EARTH_RADIUS_KM = 6371;
export declare const MAX_OFFER_IMAGES = 5;
export declare const MAX_OFFER_TITLE_LENGTH = 200;
export declare const MAX_OFFER_DESCRIPTION_LENGTH = 1000;
export declare const MAX_OFFER_TERMS_LENGTH = 2000;
export declare const DEFAULT_REDEMPTION_TTL_SECONDS = 120;
export declare const MAX_REDEMPTION_TTL_SECONDS = 600;
export declare const REDEMPTION_CODE_LENGTH = 8;
export declare const DEFAULT_PAGE_SIZE = 20;
export declare const MAX_PAGE_SIZE = 100;
export declare const DEFAULT_RATE_LIMIT_WINDOW_MS: number;
export declare const DEFAULT_RATE_LIMIT_MAX_REQUESTS = 100;
export declare const MAX_IMAGE_SIZE_MB = 5;
export declare const MAX_CSV_SIZE_MB = 10;
export declare const ALLOWED_IMAGE_TYPES: readonly ["image/jpeg", "image/png", "image/webp"];
export declare const ALLOWED_CSV_TYPES: readonly ["text/csv", "application/csv"];
export declare const SUPPORTED_LOCALES: readonly ["ar", "en"];
export declare const DEFAULT_LOCALE: "ar";
export declare const RTL_LANGUAGES: readonly ["ar"];
export declare const BUSINESS_HOURS: {
    readonly DAYS_OF_WEEK: readonly ["sunday", "monday", "tuesday", "wednesday", "thursday", "friday", "saturday"];
    readonly DEFAULT_OPEN_MINUTE: number;
    readonly DEFAULT_CLOSE_MINUTE: number;
    readonly MINUTES_IN_DAY: number;
};
export declare const SOCIAL_PATTERNS: {
    readonly FACEBOOK: RegExp;
    readonly INSTAGRAM: RegExp;
    readonly TWITTER: RegExp;
    readonly WHATSAPP: RegExp;
};
export declare const DEVICE_HASH_MIN_LENGTH = 32;
export declare const DEVICE_HASH_MAX_LENGTH = 128;
export declare const SEARCH_MIN_QUERY_LENGTH = 2;
export declare const SEARCH_MAX_QUERY_LENGTH = 100;
export declare const OFFER_TYPE_CONFIGS: {
    readonly PCT: {
        readonly minValue: 1;
        readonly maxValue: 99;
        readonly unit: "%";
    };
    readonly FIXED: {
        readonly minValue: 1;
        readonly maxValue: 10000;
        readonly unit: "LYD";
    };
    readonly BOGO: {
        readonly minBuy: 1;
        readonly maxBuy: 10;
        readonly minGet: 1;
        readonly maxGet: 5;
    };
    readonly BUNDLE: {
        readonly minItems: 2;
        readonly maxItems: 10;
    };
    readonly FLASH: {
        readonly minDurationMinutes: 5;
        readonly maxDurationMinutes: number;
    };
    readonly QTY: {
        readonly minQuantity: 2;
        readonly maxQuantity: 50;
    };
    readonly STUDENT: {
        readonly verificationRequired: true;
    };
    readonly FIRST_TIME: {
        readonly maxUsesPerUser: 1;
    };
    readonly HAPPY_HOUR: {
        readonly minDurationMinutes: 30;
        readonly maxDurationMinutes: number;
    };
};
export declare const ERROR_CODES: {
    readonly VALIDATION_ERROR: "VALIDATION_ERROR";
    readonly UNAUTHORIZED: "UNAUTHORIZED";
    readonly FORBIDDEN: "FORBIDDEN";
    readonly NOT_FOUND: "NOT_FOUND";
    readonly CONFLICT: "CONFLICT";
    readonly RATE_LIMITED: "RATE_LIMITED";
    readonly INTERNAL_ERROR: "INTERNAL_ERROR";
    readonly SERVICE_UNAVAILABLE: "SERVICE_UNAVAILABLE";
    readonly OFFER_EXPIRED: "OFFER_EXPIRED";
    readonly OFFER_INACTIVE: "OFFER_INACTIVE";
    readonly REDEMPTION_LIMIT_EXCEEDED: "REDEMPTION_LIMIT_EXCEEDED";
    readonly INVALID_LOCATION: "INVALID_LOCATION";
    readonly DEVICE_NOT_TRUSTED: "DEVICE_NOT_TRUSTED";
};
export type ErrorCode = keyof typeof ERROR_CODES;
//# sourceMappingURL=constants.d.ts.map
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ERROR_CODES = exports.OFFER_TYPE_CONFIGS = exports.SEARCH_MAX_QUERY_LENGTH = exports.SEARCH_MIN_QUERY_LENGTH = exports.DEVICE_HASH_MAX_LENGTH = exports.DEVICE_HASH_MIN_LENGTH = exports.SOCIAL_PATTERNS = exports.BUSINESS_HOURS = exports.RTL_LANGUAGES = exports.DEFAULT_LOCALE = exports.SUPPORTED_LOCALES = exports.ALLOWED_CSV_TYPES = exports.ALLOWED_IMAGE_TYPES = exports.MAX_CSV_SIZE_MB = exports.MAX_IMAGE_SIZE_MB = exports.DEFAULT_RATE_LIMIT_MAX_REQUESTS = exports.DEFAULT_RATE_LIMIT_WINDOW_MS = exports.MAX_PAGE_SIZE = exports.DEFAULT_PAGE_SIZE = exports.REDEMPTION_CODE_LENGTH = exports.MAX_REDEMPTION_TTL_SECONDS = exports.DEFAULT_REDEMPTION_TTL_SECONDS = exports.MAX_OFFER_TERMS_LENGTH = exports.MAX_OFFER_DESCRIPTION_LENGTH = exports.MAX_OFFER_TITLE_LENGTH = exports.MAX_OFFER_IMAGES = exports.EARTH_RADIUS_KM = exports.DEFAULT_SEARCH_RADIUS_KM = exports.MAX_SEARCH_RADIUS_KM = exports.DEFAULT_LOCATION = exports.LIBYAN_CITIES = exports.LIBYA_LOCALE = exports.LIBYA_CURRENCY = exports.LIBYA_TIMEZONE = exports.LIBYA_PHONE_PREFIX = void 0;
// Libya-specific constants
exports.LIBYA_PHONE_PREFIX = '+218';
exports.LIBYA_TIMEZONE = 'Africa/Tripoli';
exports.LIBYA_CURRENCY = 'LYD';
exports.LIBYA_LOCALE = 'ar-LY';
// Major Libyan cities with coordinates
exports.LIBYAN_CITIES = [
    { name: 'طرابلس', nameEn: 'Tripoli', lat: 32.8872, lng: 13.1913 },
    { name: 'بنغازي', nameEn: 'Benghazi', lat: 32.1165, lng: 20.0686 },
    { name: 'مصراتة', nameEn: 'Misrata', lat: 32.3743, lng: 15.0919 },
    { name: 'الزاوية', nameEn: 'Zawiya', lat: 32.7573, lng: 12.7277 },
    { name: 'بايدا', nameEn: 'Bayda', lat: 32.7569, lng: 21.7574 },
    { name: 'توبرق', nameEn: 'Tobruk', lat: 32.0840, lng: 23.9579 },
    { name: 'صبراتة', nameEn: 'Sabratha', lat: 32.7932, lng: 12.4892 },
    { name: 'سرت', nameEn: 'Sirte', lat: 31.2089, lng: 16.5887 },
    { name: 'غات', nameEn: 'Ghat', lat: 24.9647, lng: 10.1803 },
    { name: 'سبها', nameEn: 'Sabha', lat: 27.0377, lng: 14.4283 },
];
// Default location (Tripoli center)
exports.DEFAULT_LOCATION = {
    lat: 32.8872,
    lng: 13.1913,
    city: 'طرابلس',
    cityEn: 'Tripoli',
};
// Distance and geo constants
exports.MAX_SEARCH_RADIUS_KM = 50;
exports.DEFAULT_SEARCH_RADIUS_KM = 10;
exports.EARTH_RADIUS_KM = 6371;
// Offer constants
exports.MAX_OFFER_IMAGES = 5;
exports.MAX_OFFER_TITLE_LENGTH = 200;
exports.MAX_OFFER_DESCRIPTION_LENGTH = 1000;
exports.MAX_OFFER_TERMS_LENGTH = 2000;
// Redemption constants
exports.DEFAULT_REDEMPTION_TTL_SECONDS = 120; // 2 minutes
exports.MAX_REDEMPTION_TTL_SECONDS = 600; // 10 minutes
exports.REDEMPTION_CODE_LENGTH = 8;
// Pagination constants
exports.DEFAULT_PAGE_SIZE = 20;
exports.MAX_PAGE_SIZE = 100;
// Rate limiting
exports.DEFAULT_RATE_LIMIT_WINDOW_MS = 15 * 60 * 1000; // 15 minutes
exports.DEFAULT_RATE_LIMIT_MAX_REQUESTS = 100;
// File upload limits
exports.MAX_IMAGE_SIZE_MB = 5;
exports.MAX_CSV_SIZE_MB = 10;
exports.ALLOWED_IMAGE_TYPES = ['image/jpeg', 'image/png', 'image/webp'];
exports.ALLOWED_CSV_TYPES = ['text/csv', 'application/csv'];
// Supported locales
exports.SUPPORTED_LOCALES = ['ar', 'en'];
exports.DEFAULT_LOCALE = 'ar';
// RTL languages
exports.RTL_LANGUAGES = ['ar'];
// Business hours
exports.BUSINESS_HOURS = {
    DAYS_OF_WEEK: ['sunday', 'monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday'],
    DEFAULT_OPEN_MINUTE: 9 * 60, // 9 AM
    DEFAULT_CLOSE_MINUTE: 22 * 60, // 10 PM
    MINUTES_IN_DAY: 24 * 60,
};
// Social media and contact patterns
exports.SOCIAL_PATTERNS = {
    FACEBOOK: /^https?:\/\/(www\.)?facebook\.com\/[a-zA-Z0-9.]+$/,
    INSTAGRAM: /^https?:\/\/(www\.)?instagram\.com\/[a-zA-Z0-9_.]+$/,
    TWITTER: /^https?:\/\/(www\.)?twitter\.com\/[a-zA-Z0-9_]+$/,
    WHATSAPP: /^https?:\/\/(wa\.me|api\.whatsapp\.com)\/[0-9]+$/,
};
// Device hash patterns for fraud detection
exports.DEVICE_HASH_MIN_LENGTH = 32;
exports.DEVICE_HASH_MAX_LENGTH = 128;
// Search and filtering
exports.SEARCH_MIN_QUERY_LENGTH = 2;
exports.SEARCH_MAX_QUERY_LENGTH = 100;
// Offer type configurations
exports.OFFER_TYPE_CONFIGS = {
    PCT: { minValue: 1, maxValue: 99, unit: '%' },
    FIXED: { minValue: 1, maxValue: 10000, unit: 'LYD' },
    BOGO: { minBuy: 1, maxBuy: 10, minGet: 1, maxGet: 5 },
    BUNDLE: { minItems: 2, maxItems: 10 },
    FLASH: { minDurationMinutes: 5, maxDurationMinutes: 24 * 60 },
    QTY: { minQuantity: 2, maxQuantity: 50 },
    STUDENT: { verificationRequired: true },
    FIRST_TIME: { maxUsesPerUser: 1 },
    HAPPY_HOUR: { minDurationMinutes: 30, maxDurationMinutes: 8 * 60 },
};
// Error codes
exports.ERROR_CODES = {
    VALIDATION_ERROR: 'VALIDATION_ERROR',
    UNAUTHORIZED: 'UNAUTHORIZED',
    FORBIDDEN: 'FORBIDDEN',
    NOT_FOUND: 'NOT_FOUND',
    CONFLICT: 'CONFLICT',
    RATE_LIMITED: 'RATE_LIMITED',
    INTERNAL_ERROR: 'INTERNAL_ERROR',
    SERVICE_UNAVAILABLE: 'SERVICE_UNAVAILABLE',
    OFFER_EXPIRED: 'OFFER_EXPIRED',
    OFFER_INACTIVE: 'OFFER_INACTIVE',
    REDEMPTION_LIMIT_EXCEEDED: 'REDEMPTION_LIMIT_EXCEEDED',
    INVALID_LOCATION: 'INVALID_LOCATION',
    DEVICE_NOT_TRUSTED: 'DEVICE_NOT_TRUSTED',
};
//# sourceMappingURL=constants.js.map
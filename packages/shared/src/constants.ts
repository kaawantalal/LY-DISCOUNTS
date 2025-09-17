// Libya-specific constants
export const LIBYA_PHONE_PREFIX = '+218';
export const LIBYA_TIMEZONE = 'Africa/Tripoli';
export const LIBYA_CURRENCY = 'LYD';
export const LIBYA_LOCALE = 'ar-LY';

// Major Libyan cities with coordinates
export const LIBYAN_CITIES = [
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
] as const;

// Default location (Tripoli center)
export const DEFAULT_LOCATION = {
  lat: 32.8872,
  lng: 13.1913,
  city: 'طرابلس',
  cityEn: 'Tripoli',
};

// Distance and geo constants
export const MAX_SEARCH_RADIUS_KM = 50;
export const DEFAULT_SEARCH_RADIUS_KM = 10;
export const EARTH_RADIUS_KM = 6371;

// Offer constants
export const MAX_OFFER_IMAGES = 5;
export const MAX_OFFER_TITLE_LENGTH = 200;
export const MAX_OFFER_DESCRIPTION_LENGTH = 1000;
export const MAX_OFFER_TERMS_LENGTH = 2000;

// Redemption constants
export const DEFAULT_REDEMPTION_TTL_SECONDS = 120; // 2 minutes
export const MAX_REDEMPTION_TTL_SECONDS = 600; // 10 minutes
export const REDEMPTION_CODE_LENGTH = 8;

// Pagination constants
export const DEFAULT_PAGE_SIZE = 20;
export const MAX_PAGE_SIZE = 100;

// Rate limiting
export const DEFAULT_RATE_LIMIT_WINDOW_MS = 15 * 60 * 1000; // 15 minutes
export const DEFAULT_RATE_LIMIT_MAX_REQUESTS = 100;

// File upload limits
export const MAX_IMAGE_SIZE_MB = 5;
export const MAX_CSV_SIZE_MB = 10;
export const ALLOWED_IMAGE_TYPES = ['image/jpeg', 'image/png', 'image/webp'] as const;
export const ALLOWED_CSV_TYPES = ['text/csv', 'application/csv'] as const;

// Supported locales
export const SUPPORTED_LOCALES = ['ar', 'en'] as const;
export const DEFAULT_LOCALE = 'ar' as const;

// RTL languages
export const RTL_LANGUAGES = ['ar'] as const;

// Business hours
export const BUSINESS_HOURS = {
  DAYS_OF_WEEK: ['sunday', 'monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday'] as const,
  DEFAULT_OPEN_MINUTE: 9 * 60, // 9 AM
  DEFAULT_CLOSE_MINUTE: 22 * 60, // 10 PM
  MINUTES_IN_DAY: 24 * 60,
} as const;

// Social media and contact patterns
export const SOCIAL_PATTERNS = {
  FACEBOOK: /^https?:\/\/(www\.)?facebook\.com\/[a-zA-Z0-9.]+$/,
  INSTAGRAM: /^https?:\/\/(www\.)?instagram\.com\/[a-zA-Z0-9_.]+$/,
  TWITTER: /^https?:\/\/(www\.)?twitter\.com\/[a-zA-Z0-9_]+$/,
  WHATSAPP: /^https?:\/\/(wa\.me|api\.whatsapp\.com)\/[0-9]+$/,
} as const;

// Device hash patterns for fraud detection
export const DEVICE_HASH_MIN_LENGTH = 32;
export const DEVICE_HASH_MAX_LENGTH = 128;

// Search and filtering
export const SEARCH_MIN_QUERY_LENGTH = 2;
export const SEARCH_MAX_QUERY_LENGTH = 100;

// Offer type configurations
export const OFFER_TYPE_CONFIGS = {
  PCT: { minValue: 1, maxValue: 99, unit: '%' },
  FIXED: { minValue: 1, maxValue: 10000, unit: 'LYD' },
  BOGO: { minBuy: 1, maxBuy: 10, minGet: 1, maxGet: 5 },
  BUNDLE: { minItems: 2, maxItems: 10 },
  FLASH: { minDurationMinutes: 5, maxDurationMinutes: 24 * 60 },
  QTY: { minQuantity: 2, maxQuantity: 50 },
  STUDENT: { verificationRequired: true },
  FIRST_TIME: { maxUsesPerUser: 1 },
  HAPPY_HOUR: { minDurationMinutes: 30, maxDurationMinutes: 8 * 60 },
} as const;

// Error codes
export const ERROR_CODES = {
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
} as const;

export type ErrorCode = keyof typeof ERROR_CODES;

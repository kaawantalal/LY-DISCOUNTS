"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.generateRateLimitKey = exports.isValidJSON = exports.isNonNegativeNumber = exports.isPositiveNumber = exports.isNonEmptyArray = exports.sanitizeSearchQuery = exports.sanitizeString = exports.isFutureDate = exports.isValidDateRange = exports.isValidOfferAmount = exports.isValidOfferPercentage = exports.isValidBusinessHour = exports.isValidPassword = exports.isValidLength = exports.isValidCsvFile = exports.isValidImageFile = exports.isValidLongitude = exports.isValidLatitude = exports.isValidDeviceHash = exports.isRTLText = exports.containsArabic = exports.createSlug = exports.isValidSlug = exports.isValidUrl = exports.isValidEmail = exports.formatLibyanPhone = exports.isValidLibyanPhone = void 0;
// Phone number validation
const isValidLibyanPhone = (phone) => {
    // Libyan mobile numbers: +218 91/92/93/94/95 followed by 7 digits
    const libyanMobilePattern = /^\+218(91|92|93|94|95)\d{7}$/;
    return libyanMobilePattern.test(phone);
};
exports.isValidLibyanPhone = isValidLibyanPhone;
const formatLibyanPhone = (phone) => {
    // Remove all non-digit characters
    const digitsOnly = phone.replace(/\D/g, '');
    // Handle different input formats
    if (digitsOnly.startsWith('218')) {
        return `+${digitsOnly}`;
    }
    else if (digitsOnly.startsWith('0')) {
        // Remove leading 0 and add +218
        return `+218${digitsOnly.slice(1)}`;
    }
    else if (digitsOnly.length === 9) {
        // Assume it's a local number without country code
        return `+218${digitsOnly}`;
    }
    return phone; // Return original if can't format
};
exports.formatLibyanPhone = formatLibyanPhone;
// Email validation
const isValidEmail = (email) => {
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailPattern.test(email);
};
exports.isValidEmail = isValidEmail;
// URL validation
const isValidUrl = (url) => {
    try {
        new URL(url);
        return true;
    }
    catch {
        return false;
    }
};
exports.isValidUrl = isValidUrl;
// Slug validation
const isValidSlug = (slug) => {
    const slugPattern = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
    return slugPattern.test(slug);
};
exports.isValidSlug = isValidSlug;
const createSlug = (text) => {
    return text
        .toLowerCase()
        .trim()
        .replace(/[^\w\s-]/g, '') // Remove special characters
        .replace(/[\s_-]+/g, '-') // Replace spaces and underscores with hyphens
        .replace(/^-+|-+$/g, ''); // Remove leading/trailing hyphens
};
exports.createSlug = createSlug;
// Arabic text validation
const containsArabic = (text) => {
    const arabicPattern = /[\u0600-\u06FF\u0750-\u077F]/;
    return arabicPattern.test(text);
};
exports.containsArabic = containsArabic;
const isRTLText = (text) => {
    return (0, exports.containsArabic)(text);
};
exports.isRTLText = isRTLText;
// Device hash validation
const isValidDeviceHash = (hash) => {
    return typeof hash === 'string' && hash.length >= 32 && hash.length <= 128;
};
exports.isValidDeviceHash = isValidDeviceHash;
// Coordinate validation
const isValidLatitude = (lat) => {
    return typeof lat === 'number' && lat >= -90 && lat <= 90;
};
exports.isValidLatitude = isValidLatitude;
const isValidLongitude = (lng) => {
    return typeof lng === 'number' && lng >= -180 && lng <= 180;
};
exports.isValidLongitude = isValidLongitude;
// File validation
const isValidImageFile = (file) => {
    const validTypes = ['image/jpeg', 'image/png', 'image/webp'];
    const maxSize = 5 * 1024 * 1024; // 5MB
    return validTypes.includes(file.type) && file.size <= maxSize;
};
exports.isValidImageFile = isValidImageFile;
const isValidCsvFile = (file) => {
    const validTypes = ['text/csv', 'application/csv', 'text/plain'];
    const maxSize = 10 * 1024 * 1024; // 10MB
    return validTypes.includes(file.type) && file.size <= maxSize;
};
exports.isValidCsvFile = isValidCsvFile;
// Text length validation
const isValidLength = (text, minLength, maxLength) => {
    return text.length >= minLength && text.length <= maxLength;
};
exports.isValidLength = isValidLength;
// Password validation (if needed for admin users)
const isValidPassword = (password) => {
    // At least 8 characters, one uppercase, one lowercase, one number
    const passwordPattern = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)[a-zA-Z\d@$!%*?&]{8,}$/;
    return passwordPattern.test(password);
};
exports.isValidPassword = isValidPassword;
// Business hours validation
const isValidBusinessHour = (minute) => {
    return Number.isInteger(minute) && minute >= 0 && minute < 24 * 60;
};
exports.isValidBusinessHour = isValidBusinessHour;
// Offer validation helpers
const isValidOfferPercentage = (percentage) => {
    return typeof percentage === 'number' && percentage > 0 && percentage <= 100;
};
exports.isValidOfferPercentage = isValidOfferPercentage;
const isValidOfferAmount = (amount) => {
    return typeof amount === 'number' && amount > 0;
};
exports.isValidOfferAmount = isValidOfferAmount;
// Date validation
const isValidDateRange = (startDate, endDate) => {
    return startDate < endDate;
};
exports.isValidDateRange = isValidDateRange;
const isFutureDate = (date) => {
    return date > new Date();
};
exports.isFutureDate = isFutureDate;
// Input sanitization
const sanitizeString = (input) => {
    return input
        .trim()
        .replace(/\s+/g, ' ') // Replace multiple spaces with single space
        .replace(/[<>]/g, ''); // Remove potential HTML characters
};
exports.sanitizeString = sanitizeString;
const sanitizeSearchQuery = (query) => {
    return query
        .trim()
        .replace(/[^\w\s\u0600-\u06FF]/g, '') // Keep only letters, numbers, spaces, and Arabic characters
        .replace(/\s+/g, ' ')
        .slice(0, 100); // Limit length
};
exports.sanitizeSearchQuery = sanitizeSearchQuery;
// Array validation
const isNonEmptyArray = (arr) => {
    return Array.isArray(arr) && arr.length > 0;
};
exports.isNonEmptyArray = isNonEmptyArray;
// Numeric validation
const isPositiveNumber = (value) => {
    return typeof value === 'number' && value > 0 && isFinite(value);
};
exports.isPositiveNumber = isPositiveNumber;
const isNonNegativeNumber = (value) => {
    return typeof value === 'number' && value >= 0 && isFinite(value);
};
exports.isNonNegativeNumber = isNonNegativeNumber;
// JSON validation
const isValidJSON = (str) => {
    try {
        JSON.parse(str);
        return true;
    }
    catch {
        return false;
    }
};
exports.isValidJSON = isValidJSON;
// Rate limiting key generation
const generateRateLimitKey = (identifier, endpoint) => {
    return `ratelimit:${endpoint}:${identifier}`;
};
exports.generateRateLimitKey = generateRateLimitKey;
//# sourceMappingURL=validation.js.map
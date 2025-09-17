import { LIBYA_PHONE_PREFIX } from './constants';

// Phone number validation
export const isValidLibyanPhone = (phone: string): boolean => {
  // Libyan mobile numbers: +218 91/92/93/94/95 followed by 7 digits
  const libyanMobilePattern = /^\+218(91|92|93|94|95)\d{7}$/;
  return libyanMobilePattern.test(phone);
};

export const formatLibyanPhone = (phone: string): string => {
  // Remove all non-digit characters
  const digitsOnly = phone.replace(/\D/g, '');
  
  // Handle different input formats
  if (digitsOnly.startsWith('218')) {
    return `+${digitsOnly}`;
  } else if (digitsOnly.startsWith('0')) {
    // Remove leading 0 and add +218
    return `+218${digitsOnly.slice(1)}`;
  } else if (digitsOnly.length === 9) {
    // Assume it's a local number without country code
    return `+218${digitsOnly}`;
  }
  
  return phone; // Return original if can't format
};

// Email validation
export const isValidEmail = (email: string): boolean => {
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailPattern.test(email);
};

// URL validation
export const isValidUrl = (url: string): boolean => {
  try {
    new URL(url);
    return true;
  } catch {
    return false;
  }
};

// Slug validation
export const isValidSlug = (slug: string): boolean => {
  const slugPattern = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
  return slugPattern.test(slug);
};

export const createSlug = (text: string): string => {
  return text
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, '') // Remove special characters
    .replace(/[\s_-]+/g, '-') // Replace spaces and underscores with hyphens
    .replace(/^-+|-+$/g, ''); // Remove leading/trailing hyphens
};

// Arabic text validation
export const containsArabic = (text: string): boolean => {
  const arabicPattern = /[\u0600-\u06FF\u0750-\u077F]/;
  return arabicPattern.test(text);
};

export const isRTLText = (text: string): boolean => {
  return containsArabic(text);
};

// Device hash validation
export const isValidDeviceHash = (hash: string): boolean => {
  return typeof hash === 'string' && hash.length >= 32 && hash.length <= 128;
};

// Coordinate validation
export const isValidLatitude = (lat: number): boolean => {
  return typeof lat === 'number' && lat >= -90 && lat <= 90;
};

export const isValidLongitude = (lng: number): boolean => {
  return typeof lng === 'number' && lng >= -180 && lng <= 180;
};

// File validation
export const isValidImageFile = (file: File): boolean => {
  const validTypes = ['image/jpeg', 'image/png', 'image/webp'];
  const maxSize = 5 * 1024 * 1024; // 5MB
  
  return validTypes.includes(file.type) && file.size <= maxSize;
};

export const isValidCsvFile = (file: File): boolean => {
  const validTypes = ['text/csv', 'application/csv', 'text/plain'];
  const maxSize = 10 * 1024 * 1024; // 10MB
  
  return validTypes.includes(file.type) && file.size <= maxSize;
};

// Text length validation
export const isValidLength = (
  text: string,
  minLength: number,
  maxLength: number
): boolean => {
  return text.length >= minLength && text.length <= maxLength;
};

// Password validation (if needed for admin users)
export const isValidPassword = (password: string): boolean => {
  // At least 8 characters, one uppercase, one lowercase, one number
  const passwordPattern = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)[a-zA-Z\d@$!%*?&]{8,}$/;
  return passwordPattern.test(password);
};

// Business hours validation
export const isValidBusinessHour = (minute: number): boolean => {
  return Number.isInteger(minute) && minute >= 0 && minute < 24 * 60;
};

// Offer validation helpers
export const isValidOfferPercentage = (percentage: number): boolean => {
  return typeof percentage === 'number' && percentage > 0 && percentage <= 100;
};

export const isValidOfferAmount = (amount: number): boolean => {
  return typeof amount === 'number' && amount > 0;
};

// Date validation
export const isValidDateRange = (startDate: Date, endDate: Date): boolean => {
  return startDate < endDate;
};

export const isFutureDate = (date: Date): boolean => {
  return date > new Date();
};

// Input sanitization
export const sanitizeString = (input: string): string => {
  return input
    .trim()
    .replace(/\s+/g, ' ') // Replace multiple spaces with single space
    .replace(/[<>]/g, ''); // Remove potential HTML characters
};

export const sanitizeSearchQuery = (query: string): string => {
  return query
    .trim()
    .replace(/[^\w\s\u0600-\u06FF]/g, '') // Keep only letters, numbers, spaces, and Arabic characters
    .replace(/\s+/g, ' ')
    .slice(0, 100); // Limit length
};

// Array validation
export const isNonEmptyArray = <T>(arr: unknown): arr is T[] => {
  return Array.isArray(arr) && arr.length > 0;
};

// Numeric validation
export const isPositiveNumber = (value: unknown): value is number => {
  return typeof value === 'number' && value > 0 && isFinite(value);
};

export const isNonNegativeNumber = (value: unknown): value is number => {
  return typeof value === 'number' && value >= 0 && isFinite(value);
};

// JSON validation
export const isValidJSON = (str: string): boolean => {
  try {
    JSON.parse(str);
    return true;
  } catch {
    return false;
  }
};

// Rate limiting key generation
export const generateRateLimitKey = (
  identifier: string,
  endpoint: string
): string => {
  return `ratelimit:${endpoint}:${identifier}`;
};

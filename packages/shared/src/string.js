"use strict";
// String manipulation utilities for Arabic and English text
Object.defineProperty(exports, "__esModule", { value: true });
exports.maskPhone = exports.maskEmail = exports.formatPhoneForDisplay = exports.isEnglishOnly = exports.isArabicOnly = exports.generateSEOUrl = exports.cleanUserInput = exports.formatMerchantName = exports.generateInitials = exports.highlightSearchTerms = exports.escapeRegex = exports.generateSearchText = exports.extractKeywords = exports.normalizeArabicText = exports.removeDiacritics = exports.toTitleCase = exports.capitalizeFirst = exports.truncateArabicText = exports.truncateText = void 0;
// Text truncation
const truncateText = (text, maxLength, suffix = '...') => {
    if (text.length <= maxLength)
        return text;
    return text.slice(0, maxLength - suffix.length) + suffix;
};
exports.truncateText = truncateText;
// Arabic-aware text truncation
const truncateArabicText = (text, maxLength, suffix = '...') => {
    // Arabic text might need different handling for word boundaries
    if (text.length <= maxLength)
        return text;
    const truncated = text.slice(0, maxLength - suffix.length);
    const lastSpace = truncated.lastIndexOf(' ');
    // If we can find a word boundary, truncate there
    if (lastSpace > 0 && lastSpace > maxLength * 0.7) {
        return truncated.slice(0, lastSpace) + suffix;
    }
    return truncated + suffix;
};
exports.truncateArabicText = truncateArabicText;
// Capitalize first letter (language-aware)
const capitalizeFirst = (text) => {
    if (!text)
        return text;
    return text.charAt(0).toUpperCase() + text.slice(1).toLowerCase();
};
exports.capitalizeFirst = capitalizeFirst;
// Title case conversion
const toTitleCase = (text) => {
    return text
        .toLowerCase()
        .split(' ')
        .map(word => (0, exports.capitalizeFirst)(word))
        .join(' ');
};
exports.toTitleCase = toTitleCase;
// Remove diacritics from Arabic text for search
const removeDiacritics = (text) => {
    // Remove Arabic diacritics (Tashkeel)
    return text.replace(/[\u064B-\u0652\u0670\u0640]/g, '');
};
exports.removeDiacritics = removeDiacritics;
// Normalize Arabic text for search
const normalizeArabicText = (text) => {
    return text
        // Remove diacritics
        .replace(/[\u064B-\u0652\u0670\u0640]/g, '')
        // Normalize different forms of Alif
        .replace(/[إأآا]/g, 'ا')
        // Normalize Teh Marbuta
        .replace(/ة/g, 'ه')
        // Normalize different forms of Yeh
        .replace(/[يى]/g, 'ي')
        // Remove extra spaces
        .replace(/\s+/g, ' ')
        .trim()
        .toLowerCase();
};
exports.normalizeArabicText = normalizeArabicText;
// Extract keywords from text
const extractKeywords = (text, minLength = 3) => {
    const normalized = (0, exports.normalizeArabicText)(text);
    const words = normalized.split(/\s+/);
    return words
        .filter(word => word.length >= minLength)
        .filter((word, index, arr) => arr.indexOf(word) === index); // Remove duplicates
};
exports.extractKeywords = extractKeywords;
// Generate search-friendly text
const generateSearchText = (texts) => {
    return texts
        .map(text => (0, exports.normalizeArabicText)(text))
        .join(' ')
        .replace(/\s+/g, ' ')
        .trim();
};
exports.generateSearchText = generateSearchText;
// Escape special regex characters
const escapeRegex = (text) => {
    return text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
};
exports.escapeRegex = escapeRegex;
// Highlight search terms in text
const highlightSearchTerms = (text, searchTerm, highlightClass = 'highlight') => {
    if (!searchTerm.trim())
        return text;
    const escapedTerm = (0, exports.escapeRegex)(searchTerm);
    const regex = new RegExp(`(${escapedTerm})`, 'gi');
    return text.replace(regex, `<span class="${highlightClass}">$1</span>`);
};
exports.highlightSearchTerms = highlightSearchTerms;
// Generate initials from name
const generateInitials = (name, maxLength = 2) => {
    return name
        .split(' ')
        .map(word => word.charAt(0))
        .join('')
        .toUpperCase()
        .slice(0, maxLength);
};
exports.generateInitials = generateInitials;
// Format merchant name for display
const formatMerchantName = (name, locale = 'ar') => {
    if (locale === 'ar') {
        // For Arabic, preserve original formatting
        return name.trim();
    }
    else {
        // For English, use title case
        return (0, exports.toTitleCase)(name.trim());
    }
};
exports.formatMerchantName = formatMerchantName;
// Clean and validate user input
const cleanUserInput = (input) => {
    return input
        .trim()
        .replace(/\s+/g, ' ') // Replace multiple spaces with single space
        .replace(/[<>'"]/g, ''); // Remove potentially harmful characters
};
exports.cleanUserInput = cleanUserInput;
// Generate SEO-friendly URLs
const generateSEOUrl = (title) => {
    return title
        .toLowerCase()
        .trim()
        // Remove Arabic diacritics
        .replace(/[\u064B-\u0652\u0670\u0640]/g, '')
        // Replace Arabic characters with transliteration (simplified)
        .replace(/ا/g, 'a')
        .replace(/ب/g, 'b')
        .replace(/ت/g, 't')
        .replace(/ث/g, 'th')
        .replace(/ج/g, 'j')
        .replace(/ح/g, 'h')
        .replace(/خ/g, 'kh')
        .replace(/د/g, 'd')
        .replace(/ذ/g, 'dh')
        .replace(/ر/g, 'r')
        .replace(/ز/g, 'z')
        .replace(/س/g, 's')
        .replace(/ش/g, 'sh')
        .replace(/ص/g, 's')
        .replace(/ض/g, 'd')
        .replace(/ط/g, 't')
        .replace(/ظ/g, 'z')
        .replace(/ع/g, 'a')
        .replace(/غ/g, 'gh')
        .replace(/ف/g, 'f')
        .replace(/ق/g, 'q')
        .replace(/ك/g, 'k')
        .replace(/ل/g, 'l')
        .replace(/م/g, 'm')
        .replace(/ن/g, 'n')
        .replace(/ه/g, 'h')
        .replace(/و/g, 'w')
        .replace(/ي/g, 'y')
        // Replace spaces and special characters with hyphens
        .replace(/[^\w\-]+/g, '-')
        // Remove multiple hyphens
        .replace(/--+/g, '-')
        // Remove leading/trailing hyphens
        .replace(/^-+|-+$/g, '')
        // Limit length
        .slice(0, 100);
};
exports.generateSEOUrl = generateSEOUrl;
// Check if string contains only Arabic characters
const isArabicOnly = (text) => {
    const arabicPattern = /^[\u0600-\u06FF\u0750-\u077F\s\d]+$/;
    return arabicPattern.test(text.trim());
};
exports.isArabicOnly = isArabicOnly;
// Check if string contains only English characters
const isEnglishOnly = (text) => {
    const englishPattern = /^[a-zA-Z\s\d]+$/;
    return englishPattern.test(text.trim());
};
exports.isEnglishOnly = isEnglishOnly;
// Format phone number for display
const formatPhoneForDisplay = (phone) => {
    // Format +218911234567 as +218 91 123 4567
    if (phone.startsWith('+218') && phone.length === 13) {
        return `${phone.slice(0, 4)} ${phone.slice(4, 6)} ${phone.slice(6, 9)} ${phone.slice(9)}`;
    }
    return phone;
};
exports.formatPhoneForDisplay = formatPhoneForDisplay;
// Mask sensitive information
const maskEmail = (email) => {
    const [username, domain] = email.split('@');
    if (!username || !domain)
        return email;
    const maskedUsername = username.length > 2
        ? `${username.charAt(0)}${'*'.repeat(username.length - 2)}${username.charAt(username.length - 1)}`
        : username;
    return `${maskedUsername}@${domain}`;
};
exports.maskEmail = maskEmail;
const maskPhone = (phone) => {
    if (phone.length < 4)
        return phone;
    return `${phone.slice(0, -4)}${'*'.repeat(4)}`;
};
exports.maskPhone = maskPhone;
//# sourceMappingURL=string.js.map
// String manipulation utilities for Arabic and English text

// Text truncation
export const truncateText = (
  text: string,
  maxLength: number,
  suffix = '...'
): string => {
  if (text.length <= maxLength) return text;
  return text.slice(0, maxLength - suffix.length) + suffix;
};

// Arabic-aware text truncation
export const truncateArabicText = (
  text: string,
  maxLength: number,
  suffix = '...'
): string => {
  // Arabic text might need different handling for word boundaries
  if (text.length <= maxLength) return text;
  
  const truncated = text.slice(0, maxLength - suffix.length);
  const lastSpace = truncated.lastIndexOf(' ');
  
  // If we can find a word boundary, truncate there
  if (lastSpace > 0 && lastSpace > maxLength * 0.7) {
    return truncated.slice(0, lastSpace) + suffix;
  }
  
  return truncated + suffix;
};

// Capitalize first letter (language-aware)
export const capitalizeFirst = (text: string): string => {
  if (!text) return text;
  return text.charAt(0).toUpperCase() + text.slice(1).toLowerCase();
};

// Title case conversion
export const toTitleCase = (text: string): string => {
  return text
    .toLowerCase()
    .split(' ')
    .map(word => capitalizeFirst(word))
    .join(' ');
};

// Remove diacritics from Arabic text for search
export const removeDiacritics = (text: string): string => {
  // Remove Arabic diacritics (Tashkeel)
  return text.replace(/[\u064B-\u0652\u0670\u0640]/g, '');
};

// Normalize Arabic text for search
export const normalizeArabicText = (text: string): string => {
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

// Extract keywords from text
export const extractKeywords = (text: string, minLength = 3): string[] => {
  const normalized = normalizeArabicText(text);
  const words = normalized.split(/\s+/);
  
  return words
    .filter(word => word.length >= minLength)
    .filter((word, index, arr) => arr.indexOf(word) === index); // Remove duplicates
};

// Generate search-friendly text
export const generateSearchText = (texts: string[]): string => {
  return texts
    .map(text => normalizeArabicText(text))
    .join(' ')
    .replace(/\s+/g, ' ')
    .trim();
};

// Escape special regex characters
export const escapeRegex = (text: string): string => {
  return text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
};

// Highlight search terms in text
export const highlightSearchTerms = (
  text: string,
  searchTerm: string,
  highlightClass = 'highlight'
): string => {
  if (!searchTerm.trim()) return text;
  
  const escapedTerm = escapeRegex(searchTerm);
  const regex = new RegExp(`(${escapedTerm})`, 'gi');
  
  return text.replace(regex, `<span class="${highlightClass}">$1</span>`);
};

// Generate initials from name
export const generateInitials = (name: string, maxLength = 2): string => {
  return name
    .split(' ')
    .map(word => word.charAt(0))
    .join('')
    .toUpperCase()
    .slice(0, maxLength);
};

// Format merchant name for display
export const formatMerchantName = (name: string, locale = 'ar'): string => {
  if (locale === 'ar') {
    // For Arabic, preserve original formatting
    return name.trim();
  } else {
    // For English, use title case
    return toTitleCase(name.trim());
  }
};

// Clean and validate user input
export const cleanUserInput = (input: string): string => {
  return input
    .trim()
    .replace(/\s+/g, ' ') // Replace multiple spaces with single space
    .replace(/[<>'"]/g, ''); // Remove potentially harmful characters
};

// Generate SEO-friendly URLs
export const generateSEOUrl = (title: string): string => {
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

// Check if string contains only Arabic characters
export const isArabicOnly = (text: string): boolean => {
  const arabicPattern = /^[\u0600-\u06FF\u0750-\u077F\s\d]+$/;
  return arabicPattern.test(text.trim());
};

// Check if string contains only English characters
export const isEnglishOnly = (text: string): boolean => {
  const englishPattern = /^[a-zA-Z\s\d]+$/;
  return englishPattern.test(text.trim());
};

// Format phone number for display
export const formatPhoneForDisplay = (phone: string): string => {
  // Format +218911234567 as +218 91 123 4567
  if (phone.startsWith('+218') && phone.length === 13) {
    return `${phone.slice(0, 4)} ${phone.slice(4, 6)} ${phone.slice(6, 9)} ${phone.slice(9)}`;
  }
  return phone;
};

// Mask sensitive information
export const maskEmail = (email: string): string => {
  const [username, domain] = email.split('@');
  if (!username || !domain) return email;
  
  const maskedUsername = username.length > 2 
    ? `${username.charAt(0)}${'*'.repeat(username.length - 2)}${username.charAt(username.length - 1)}`
    : username;
    
  return `${maskedUsername}@${domain}`;
};

export const maskPhone = (phone: string): string => {
  if (phone.length < 4) return phone;
  return `${phone.slice(0, -4)}${'*'.repeat(4)}`;
};

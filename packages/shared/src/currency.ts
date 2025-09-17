import { LIBYA_CURRENCY } from './constants';

// Currency formatting utilities
export const formatCurrency = (
  amount: number,
  currency = LIBYA_CURRENCY,
  locale = 'ar'
): string => {
  const formatter = new Intl.NumberFormat(
    locale === 'ar' ? 'ar-LY' : 'en-LY',
    {
      style: 'currency',
      currency,
      minimumFractionDigits: currency === 'LYD' ? 3 : 2, // LYD has 3 decimal places (dirhams)
      maximumFractionDigits: currency === 'LYD' ? 3 : 2,
    }
  );

  return formatter.format(amount);
};

// Format currency without symbol
export const formatAmount = (
  amount: number,
  locale = 'ar',
  decimalPlaces = 3
): string => {
  const formatter = new Intl.NumberFormat(
    locale === 'ar' ? 'ar-LY' : 'en-LY',
    {
      minimumFractionDigits: decimalPlaces,
      maximumFractionDigits: decimalPlaces,
    }
  );

  return formatter.format(amount);
};

// Convert between major and minor currency units
export const toMinorUnits = (amount: number, currency = LIBYA_CURRENCY): number => {
  const multiplier = currency === 'LYD' ? 1000 : 100; // LYD uses dirhams (1000 dirhams = 1 LYD)
  return Math.round(amount * multiplier);
};

export const fromMinorUnits = (amount: number, currency = LIBYA_CURRENCY): number => {
  const divisor = currency === 'LYD' ? 1000 : 100;
  return amount / divisor;
};

// Validate currency amounts
export const isValidAmount = (amount: unknown): amount is number => {
  return typeof amount === 'number' && !isNaN(amount) && isFinite(amount) && amount >= 0;
};

// Calculate discount amounts
export interface DiscountCalculation {
  originalAmount: number;
  discountAmount: number;
  finalAmount: number;
  discountPercentage: number;
}

export const calculatePercentageDiscount = (
  originalAmount: number,
  discountPercentage: number
): DiscountCalculation => {
  const discountAmount = (originalAmount * discountPercentage) / 100;
  const finalAmount = originalAmount - discountAmount;

  return {
    originalAmount,
    discountAmount,
    finalAmount,
    discountPercentage,
  };
};

export const calculateFixedDiscount = (
  originalAmount: number,
  discountAmount: number
): DiscountCalculation => {
  const finalAmount = Math.max(0, originalAmount - discountAmount);
  const actualDiscountAmount = originalAmount - finalAmount;
  const discountPercentage = (actualDiscountAmount / originalAmount) * 100;

  return {
    originalAmount,
    discountAmount: actualDiscountAmount,
    finalAmount,
    discountPercentage,
  };
};

// Price comparison utilities
export const formatPriceRange = (
  minPrice: number,
  maxPrice: number,
  currency = LIBYA_CURRENCY,
  locale = 'ar'
): string => {
  if (minPrice === maxPrice) {
    return formatCurrency(minPrice, currency, locale);
  }

  const formattedMin = formatCurrency(minPrice, currency, locale);
  const formattedMax = formatCurrency(maxPrice, currency, locale);

  return locale === 'ar' 
    ? `${formattedMin} - ${formattedMax}`
    : `${formattedMin} - ${formattedMax}`;
};

// Tax calculations (if applicable)
export const calculateTax = (amount: number, taxRate: number): number => {
  return (amount * taxRate) / 100;
};

export const addTax = (amount: number, taxRate: number): number => {
  return amount + calculateTax(amount, taxRate);
};

export const removeTax = (amountWithTax: number, taxRate: number): number => {
  return amountWithTax / (1 + taxRate / 100);
};

// Round to currency precision
export const roundToCurrency = (amount: number, currency = LIBYA_CURRENCY): number => {
  const precision = currency === 'LYD' ? 3 : 2;
  const multiplier = Math.pow(10, precision);
  return Math.round(amount * multiplier) / multiplier;
};

// Format savings display
export const formatSavings = (
  originalAmount: number,
  discountedAmount: number,
  locale = 'ar'
): string => {
  const savings = originalAmount - discountedAmount;
  const percentage = (savings / originalAmount) * 100;

  const formattedSavings = formatCurrency(savings, LIBYA_CURRENCY, locale);
  const formattedPercentage = Math.round(percentage);

  if (locale === 'ar') {
    return `وفر ${formattedSavings} (${formattedPercentage}%)`;
  } else {
    return `Save ${formattedSavings} (${formattedPercentage}%)`;
  }
};

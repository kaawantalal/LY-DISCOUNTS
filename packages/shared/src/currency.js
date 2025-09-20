"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.formatSavings = exports.roundToCurrency = exports.removeTax = exports.addTax = exports.calculateTax = exports.formatPriceRange = exports.calculateFixedDiscount = exports.calculatePercentageDiscount = exports.isValidAmount = exports.fromMinorUnits = exports.toMinorUnits = exports.formatAmount = exports.formatCurrency = void 0;
const constants_1 = require("./constants");
// Currency formatting utilities
const formatCurrency = (amount, currency = constants_1.LIBYA_CURRENCY, locale = 'ar') => {
    const formatter = new Intl.NumberFormat(locale === 'ar' ? 'ar-LY' : 'en-LY', {
        style: 'currency',
        currency,
        minimumFractionDigits: currency === 'LYD' ? 3 : 2, // LYD has 3 decimal places (dirhams)
        maximumFractionDigits: currency === 'LYD' ? 3 : 2,
    });
    return formatter.format(amount);
};
exports.formatCurrency = formatCurrency;
// Format currency without symbol
const formatAmount = (amount, locale = 'ar', decimalPlaces = 3) => {
    const formatter = new Intl.NumberFormat(locale === 'ar' ? 'ar-LY' : 'en-LY', {
        minimumFractionDigits: decimalPlaces,
        maximumFractionDigits: decimalPlaces,
    });
    return formatter.format(amount);
};
exports.formatAmount = formatAmount;
// Convert between major and minor currency units
const toMinorUnits = (amount, currency = constants_1.LIBYA_CURRENCY) => {
    const multiplier = currency === 'LYD' ? 1000 : 100; // LYD uses dirhams (1000 dirhams = 1 LYD)
    return Math.round(amount * multiplier);
};
exports.toMinorUnits = toMinorUnits;
const fromMinorUnits = (amount, currency = constants_1.LIBYA_CURRENCY) => {
    const divisor = currency === 'LYD' ? 1000 : 100;
    return amount / divisor;
};
exports.fromMinorUnits = fromMinorUnits;
// Validate currency amounts
const isValidAmount = (amount) => {
    return typeof amount === 'number' && !isNaN(amount) && isFinite(amount) && amount >= 0;
};
exports.isValidAmount = isValidAmount;
const calculatePercentageDiscount = (originalAmount, discountPercentage) => {
    const discountAmount = (originalAmount * discountPercentage) / 100;
    const finalAmount = originalAmount - discountAmount;
    return {
        originalAmount,
        discountAmount,
        finalAmount,
        discountPercentage,
    };
};
exports.calculatePercentageDiscount = calculatePercentageDiscount;
const calculateFixedDiscount = (originalAmount, discountAmount) => {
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
exports.calculateFixedDiscount = calculateFixedDiscount;
// Price comparison utilities
const formatPriceRange = (minPrice, maxPrice, currency = constants_1.LIBYA_CURRENCY, locale = 'ar') => {
    if (minPrice === maxPrice) {
        return (0, exports.formatCurrency)(minPrice, currency, locale);
    }
    const formattedMin = (0, exports.formatCurrency)(minPrice, currency, locale);
    const formattedMax = (0, exports.formatCurrency)(maxPrice, currency, locale);
    return locale === 'ar'
        ? `${formattedMin} - ${formattedMax}`
        : `${formattedMin} - ${formattedMax}`;
};
exports.formatPriceRange = formatPriceRange;
// Tax calculations (if applicable)
const calculateTax = (amount, taxRate) => {
    return (amount * taxRate) / 100;
};
exports.calculateTax = calculateTax;
const addTax = (amount, taxRate) => {
    return amount + (0, exports.calculateTax)(amount, taxRate);
};
exports.addTax = addTax;
const removeTax = (amountWithTax, taxRate) => {
    return amountWithTax / (1 + taxRate / 100);
};
exports.removeTax = removeTax;
// Round to currency precision
const roundToCurrency = (amount, currency = constants_1.LIBYA_CURRENCY) => {
    const precision = currency === 'LYD' ? 3 : 2;
    const multiplier = Math.pow(10, precision);
    return Math.round(amount * multiplier) / multiplier;
};
exports.roundToCurrency = roundToCurrency;
// Format savings display
const formatSavings = (originalAmount, discountedAmount, locale = 'ar') => {
    const savings = originalAmount - discountedAmount;
    const percentage = (savings / originalAmount) * 100;
    const formattedSavings = (0, exports.formatCurrency)(savings, constants_1.LIBYA_CURRENCY, locale);
    const formattedPercentage = Math.round(percentage);
    if (locale === 'ar') {
        return `وفر ${formattedSavings} (${formattedPercentage}%)`;
    }
    else {
        return `Save ${formattedSavings} (${formattedPercentage}%)`;
    }
};
exports.formatSavings = formatSavings;
//# sourceMappingURL=currency.js.map
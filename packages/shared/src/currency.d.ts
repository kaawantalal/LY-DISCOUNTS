export declare const formatCurrency: (amount: number, currency?: string, locale?: string) => string;
export declare const formatAmount: (amount: number, locale?: string, decimalPlaces?: number) => string;
export declare const toMinorUnits: (amount: number, currency?: string) => number;
export declare const fromMinorUnits: (amount: number, currency?: string) => number;
export declare const isValidAmount: (amount: unknown) => amount is number;
export interface DiscountCalculation {
    originalAmount: number;
    discountAmount: number;
    finalAmount: number;
    discountPercentage: number;
}
export declare const calculatePercentageDiscount: (originalAmount: number, discountPercentage: number) => DiscountCalculation;
export declare const calculateFixedDiscount: (originalAmount: number, discountAmount: number) => DiscountCalculation;
export declare const formatPriceRange: (minPrice: number, maxPrice: number, currency?: string, locale?: string) => string;
export declare const calculateTax: (amount: number, taxRate: number) => number;
export declare const addTax: (amount: number, taxRate: number) => number;
export declare const removeTax: (amountWithTax: number, taxRate: number) => number;
export declare const roundToCurrency: (amount: number, currency?: string) => number;
export declare const formatSavings: (originalAmount: number, discountedAmount: number, locale?: string) => string;
//# sourceMappingURL=currency.d.ts.map
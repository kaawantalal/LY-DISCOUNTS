export declare const isRTL: (locale?: string) => boolean;
export declare const setupRTL: (locale: string) => void;
export declare const getRTLStyle: (style: any, isRTL: boolean) => any;
export declare const getRTLIcon: (iconName: string, isRTL: boolean) => string;
export declare const useRTL: () => {
    isRTL: boolean;
    locale: import("../state/appStore").Locale;
    rtlStyle: (style: any) => any;
    rtlIcon: (iconName: string) => string;
};
//# sourceMappingURL=rtl.d.ts.map
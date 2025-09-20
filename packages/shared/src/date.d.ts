export declare const formatDate: (date: Date | string, formatStr: string, locale?: string) => string;
export declare const formatDateInTimezone: (date: Date | string, formatStr: string, timezone?: string, locale?: string) => string;
export declare const formatRelativeTime: (date: Date | string, locale?: string) => string;
export declare const convertToLibyaTime: (date: Date | string) => Date;
export declare const convertFromLibyaTime: (date: Date) => Date;
export declare const minutesToTime: (minutes: number) => string;
export declare const timeToMinutes: (time: string) => number;
export declare const isTimeInRange: (currentMinutes: number, openMinutes: number, closeMinutes: number) => boolean;
export declare const getCurrentMinutesInTimezone: (timezone?: string) => number;
export declare const getDayOfWeek: (date: Date | string, timezone?: string) => number;
export declare const isOfferActive: (startsAt: Date | string, endsAt: Date | string) => boolean;
export declare const getOfferTimeRemaining: (endsAt: Date | string) => number;
export declare const formatOfferTimeRemaining: (endsAt: Date | string, locale?: string) => string | null;
export declare const PRAYER_TIMES: {
    readonly FRIDAY_PRAYER_START: number;
    readonly FRIDAY_PRAYER_END: number;
};
export declare const isBusinessHoursAffectedByPrayer: (openMinutes: number, closeMinutes: number, dayOfWeek: number) => boolean;
export declare const isRamadan: (date?: Date | string) => boolean;
export declare const isValidDate: (date: unknown) => date is Date;
export declare const isValidDateString: (dateString: unknown) => dateString is string;
//# sourceMappingURL=date.d.ts.map
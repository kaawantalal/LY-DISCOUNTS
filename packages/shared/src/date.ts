import { format, formatDistanceToNow, isAfter, isBefore, parseISO } from 'date-fns';
import { zonedTimeToUtc, utcToZonedTime, format as formatTz } from 'date-fns-tz';
import { ar, enUS } from 'date-fns/locale';
import { LIBYA_TIMEZONE } from './constants';

// Date formatting utilities
export const formatDate = (date: Date | string, formatStr: string, locale = 'ar'): string => {
  const dateObj = typeof date === 'string' ? parseISO(date) : date;
  const localeObj = locale === 'ar' ? ar : enUS;
  return format(dateObj, formatStr, { locale: localeObj });
};

export const formatDateInTimezone = (
  date: Date | string,
  formatStr: string,
  timezone = LIBYA_TIMEZONE,
  locale = 'ar'
): string => {
  const dateObj = typeof date === 'string' ? parseISO(date) : date;
  const localeObj = locale === 'ar' ? ar : enUS;
  return formatTz(dateObj, formatStr, { timeZone: timezone, locale: localeObj });
};

export const formatRelativeTime = (date: Date | string, locale = 'ar'): string => {
  const dateObj = typeof date === 'string' ? parseISO(date) : date;
  const localeObj = locale === 'ar' ? ar : enUS;
  return formatDistanceToNow(dateObj, { addSuffix: true, locale: localeObj });
};

// Timezone utilities
export const convertToLibyaTime = (date: Date | string): Date => {
  const dateObj = typeof date === 'string' ? parseISO(date) : date;
  return utcToZonedTime(dateObj, LIBYA_TIMEZONE);
};

export const convertFromLibyaTime = (date: Date): Date => {
  return zonedTimeToUtc(date, LIBYA_TIMEZONE);
};

// Business hours utilities
export const minutesToTime = (minutes: number): string => {
  const hours = Math.floor(minutes / 60);
  const mins = minutes % 60;
  return `${hours.toString().padStart(2, '0')}:${mins.toString().padStart(2, '0')}`;
};

export const timeToMinutes = (time: string): number => {
  const [hours, minutes] = time.split(':').map(Number);
  return hours * 60 + minutes;
};

export const isTimeInRange = (
  currentMinutes: number,
  openMinutes: number,
  closeMinutes: number
): boolean => {
  if (closeMinutes > openMinutes) {
    // Same day (e.g., 9:00 - 22:00)
    return currentMinutes >= openMinutes && currentMinutes <= closeMinutes;
  } else {
    // Crosses midnight (e.g., 22:00 - 2:00)
    return currentMinutes >= openMinutes || currentMinutes <= closeMinutes;
  }
};

export const getCurrentMinutesInTimezone = (timezone = LIBYA_TIMEZONE): number => {
  const now = new Date();
  const zonedNow = utcToZonedTime(now, timezone);
  return zonedNow.getHours() * 60 + zonedNow.getMinutes();
};

export const getDayOfWeek = (date: Date | string, timezone = LIBYA_TIMEZONE): number => {
  const dateObj = typeof date === 'string' ? parseISO(date) : date;
  const zonedDate = utcToZonedTime(dateObj, timezone);
  return zonedDate.getDay(); // 0 = Sunday, 1 = Monday, ..., 6 = Saturday
};

// Offer timing utilities
export const isOfferActive = (startsAt: Date | string, endsAt: Date | string): boolean => {
  const now = new Date();
  const startDate = typeof startsAt === 'string' ? parseISO(startsAt) : startsAt;
  const endDate = typeof endsAt === 'string' ? parseISO(endsAt) : endsAt;
  
  return isAfter(now, startDate) && isBefore(now, endDate);
};

export const getOfferTimeRemaining = (endsAt: Date | string): number => {
  const now = new Date();
  const endDate = typeof endsAt === 'string' ? parseISO(endsAt) : endsAt;
  
  return Math.max(0, endDate.getTime() - now.getTime());
};

export const formatOfferTimeRemaining = (
  endsAt: Date | string,
  locale = 'ar'
): string | null => {
  const timeRemaining = getOfferTimeRemaining(endsAt);
  
  if (timeRemaining <= 0) {
    return null; // Offer expired
  }
  
  const endDate = typeof endsAt === 'string' ? parseISO(endsAt) : endsAt;
  return formatRelativeTime(endDate, locale);
};

// Prayer times utilities (for business hours consideration)
export const PRAYER_TIMES = {
  FRIDAY_PRAYER_START: 12 * 60, // 12:00 PM
  FRIDAY_PRAYER_END: 14 * 60,   // 2:00 PM
} as const;

export const isBusinessHoursAffectedByPrayer = (
  openMinutes: number,
  closeMinutes: number,
  dayOfWeek: number
): boolean => {
  // Friday (5) prayer time consideration
  if (dayOfWeek === 5) {
    return (
      openMinutes <= PRAYER_TIMES.FRIDAY_PRAYER_END &&
      closeMinutes >= PRAYER_TIMES.FRIDAY_PRAYER_START
    );
  }
  return false;
};

// Ramadan utilities (for special business hours)
export const isRamadan = (date: Date | string = new Date()): boolean => {
  // This is a simplified check - in production, you'd use a proper Islamic calendar library
  const dateObj = typeof date === 'string' ? parseISO(date) : date;
  const year = dateObj.getFullYear();
  
  // Approximate Ramadan dates (would need proper Islamic calendar calculation)
  // This is just a placeholder - use a proper Islamic calendar library
  const ramadanRanges = {
    2024: { start: new Date(2024, 2, 10), end: new Date(2024, 3, 9) }, // March 10 - April 9
    2025: { start: new Date(2025, 1, 28), end: new Date(2025, 2, 29) }, // Feb 28 - March 29
  };
  
  const range = ramadanRanges[year as keyof typeof ramadanRanges];
  if (!range) return false;
  
  return isAfter(dateObj, range.start) && isBefore(dateObj, range.end);
};

// Date validation
export const isValidDate = (date: unknown): date is Date => {
  return date instanceof Date && !isNaN(date.getTime());
};

export const isValidDateString = (dateString: unknown): dateString is string => {
  if (typeof dateString !== 'string') return false;
  const date = parseISO(dateString);
  return isValidDate(date);
};

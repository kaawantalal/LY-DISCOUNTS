"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.isValidDateString = exports.isValidDate = exports.isRamadan = exports.isBusinessHoursAffectedByPrayer = exports.PRAYER_TIMES = exports.formatOfferTimeRemaining = exports.getOfferTimeRemaining = exports.isOfferActive = exports.getDayOfWeek = exports.getCurrentMinutesInTimezone = exports.isTimeInRange = exports.timeToMinutes = exports.minutesToTime = exports.convertFromLibyaTime = exports.convertToLibyaTime = exports.formatRelativeTime = exports.formatDateInTimezone = exports.formatDate = void 0;
const date_fns_1 = require("date-fns");
const date_fns_tz_1 = require("date-fns-tz");
const locale_1 = require("date-fns/locale");
const constants_1 = require("./constants");
// Date formatting utilities
const formatDate = (date, formatStr, locale = 'ar') => {
    const dateObj = typeof date === 'string' ? (0, date_fns_1.parseISO)(date) : date;
    const localeObj = locale === 'ar' ? locale_1.ar : locale_1.enUS;
    return (0, date_fns_1.format)(dateObj, formatStr, { locale: localeObj });
};
exports.formatDate = formatDate;
const formatDateInTimezone = (date, formatStr, timezone = constants_1.LIBYA_TIMEZONE, locale = 'ar') => {
    const dateObj = typeof date === 'string' ? (0, date_fns_1.parseISO)(date) : date;
    const localeObj = locale === 'ar' ? locale_1.ar : locale_1.enUS;
    return (0, date_fns_tz_1.format)(dateObj, formatStr, { timeZone: timezone, locale: localeObj });
};
exports.formatDateInTimezone = formatDateInTimezone;
const formatRelativeTime = (date, locale = 'ar') => {
    const dateObj = typeof date === 'string' ? (0, date_fns_1.parseISO)(date) : date;
    const localeObj = locale === 'ar' ? locale_1.ar : locale_1.enUS;
    return (0, date_fns_1.formatDistanceToNow)(dateObj, { addSuffix: true, locale: localeObj });
};
exports.formatRelativeTime = formatRelativeTime;
// Timezone utilities
const convertToLibyaTime = (date) => {
    const dateObj = typeof date === 'string' ? (0, date_fns_1.parseISO)(date) : date;
    return (0, date_fns_tz_1.utcToZonedTime)(dateObj, constants_1.LIBYA_TIMEZONE);
};
exports.convertToLibyaTime = convertToLibyaTime;
const convertFromLibyaTime = (date) => {
    return (0, date_fns_tz_1.zonedTimeToUtc)(date, constants_1.LIBYA_TIMEZONE);
};
exports.convertFromLibyaTime = convertFromLibyaTime;
// Business hours utilities
const minutesToTime = (minutes) => {
    const hours = Math.floor(minutes / 60);
    const mins = minutes % 60;
    return `${hours.toString().padStart(2, '0')}:${mins.toString().padStart(2, '0')}`;
};
exports.minutesToTime = minutesToTime;
const timeToMinutes = (time) => {
    const [hours, minutes] = time.split(':').map(Number);
    return hours * 60 + minutes;
};
exports.timeToMinutes = timeToMinutes;
const isTimeInRange = (currentMinutes, openMinutes, closeMinutes) => {
    if (closeMinutes > openMinutes) {
        // Same day (e.g., 9:00 - 22:00)
        return currentMinutes >= openMinutes && currentMinutes <= closeMinutes;
    }
    else {
        // Crosses midnight (e.g., 22:00 - 2:00)
        return currentMinutes >= openMinutes || currentMinutes <= closeMinutes;
    }
};
exports.isTimeInRange = isTimeInRange;
const getCurrentMinutesInTimezone = (timezone = constants_1.LIBYA_TIMEZONE) => {
    const now = new Date();
    const zonedNow = (0, date_fns_tz_1.utcToZonedTime)(now, timezone);
    return zonedNow.getHours() * 60 + zonedNow.getMinutes();
};
exports.getCurrentMinutesInTimezone = getCurrentMinutesInTimezone;
const getDayOfWeek = (date, timezone = constants_1.LIBYA_TIMEZONE) => {
    const dateObj = typeof date === 'string' ? (0, date_fns_1.parseISO)(date) : date;
    const zonedDate = (0, date_fns_tz_1.utcToZonedTime)(dateObj, timezone);
    return zonedDate.getDay(); // 0 = Sunday, 1 = Monday, ..., 6 = Saturday
};
exports.getDayOfWeek = getDayOfWeek;
// Offer timing utilities
const isOfferActive = (startsAt, endsAt) => {
    const now = new Date();
    const startDate = typeof startsAt === 'string' ? (0, date_fns_1.parseISO)(startsAt) : startsAt;
    const endDate = typeof endsAt === 'string' ? (0, date_fns_1.parseISO)(endsAt) : endsAt;
    return (0, date_fns_1.isAfter)(now, startDate) && (0, date_fns_1.isBefore)(now, endDate);
};
exports.isOfferActive = isOfferActive;
const getOfferTimeRemaining = (endsAt) => {
    const now = new Date();
    const endDate = typeof endsAt === 'string' ? (0, date_fns_1.parseISO)(endsAt) : endsAt;
    return Math.max(0, endDate.getTime() - now.getTime());
};
exports.getOfferTimeRemaining = getOfferTimeRemaining;
const formatOfferTimeRemaining = (endsAt, locale = 'ar') => {
    const timeRemaining = (0, exports.getOfferTimeRemaining)(endsAt);
    if (timeRemaining <= 0) {
        return null; // Offer expired
    }
    const endDate = typeof endsAt === 'string' ? (0, date_fns_1.parseISO)(endsAt) : endsAt;
    return (0, exports.formatRelativeTime)(endDate, locale);
};
exports.formatOfferTimeRemaining = formatOfferTimeRemaining;
// Prayer times utilities (for business hours consideration)
exports.PRAYER_TIMES = {
    FRIDAY_PRAYER_START: 12 * 60, // 12:00 PM
    FRIDAY_PRAYER_END: 14 * 60, // 2:00 PM
};
const isBusinessHoursAffectedByPrayer = (openMinutes, closeMinutes, dayOfWeek) => {
    // Friday (5) prayer time consideration
    if (dayOfWeek === 5) {
        return (openMinutes <= exports.PRAYER_TIMES.FRIDAY_PRAYER_END &&
            closeMinutes >= exports.PRAYER_TIMES.FRIDAY_PRAYER_START);
    }
    return false;
};
exports.isBusinessHoursAffectedByPrayer = isBusinessHoursAffectedByPrayer;
// Ramadan utilities (for special business hours)
const isRamadan = (date = new Date()) => {
    // This is a simplified check - in production, you'd use a proper Islamic calendar library
    const dateObj = typeof date === 'string' ? (0, date_fns_1.parseISO)(date) : date;
    const year = dateObj.getFullYear();
    // Approximate Ramadan dates (would need proper Islamic calendar calculation)
    // This is just a placeholder - use a proper Islamic calendar library
    const ramadanRanges = {
        2024: { start: new Date(2024, 2, 10), end: new Date(2024, 3, 9) }, // March 10 - April 9
        2025: { start: new Date(2025, 1, 28), end: new Date(2025, 2, 29) }, // Feb 28 - March 29
    };
    const range = ramadanRanges[year];
    if (!range)
        return false;
    return (0, date_fns_1.isAfter)(dateObj, range.start) && (0, date_fns_1.isBefore)(dateObj, range.end);
};
exports.isRamadan = isRamadan;
// Date validation
const isValidDate = (date) => {
    return date instanceof Date && !isNaN(date.getTime());
};
exports.isValidDate = isValidDate;
const isValidDateString = (dateString) => {
    if (typeof dateString !== 'string')
        return false;
    const date = (0, date_fns_1.parseISO)(dateString);
    return (0, exports.isValidDate)(date);
};
exports.isValidDateString = isValidDateString;
//# sourceMappingURL=date.js.map
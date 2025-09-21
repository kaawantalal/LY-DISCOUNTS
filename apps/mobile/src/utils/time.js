"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.isTomorrow = exports.isToday = exports.getRelativeTime = exports.formatDateTime = exports.formatDate = exports.formatDistance = exports.getTimeColor = exports.isExpiringSoon = exports.formatTimeRemaining = void 0;
// Time utility functions
const formatTimeRemaining = (endTime) => {
    const now = new Date();
    const end = new Date(endTime);
    const diff = end.getTime() - now.getTime();
    if (diff <= 0)
        return '00:00';
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((diff % (1000 * 60)) / 1000);
    if (days > 0) {
        return `${days}d ${hours}h`;
    }
    else if (hours > 0) {
        return `${hours}h ${minutes}m`;
    }
    else {
        return `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
    }
};
exports.formatTimeRemaining = formatTimeRemaining;
const isExpiringSoon = (endTime, thresholdMinutes = 20) => {
    const now = new Date();
    const end = new Date(endTime);
    const diff = end.getTime() - now.getTime();
    const thresholdMs = thresholdMinutes * 60 * 1000;
    return diff > 0 && diff <= thresholdMs;
};
exports.isExpiringSoon = isExpiringSoon;
const getTimeColor = (endTime, colors) => {
    const now = new Date();
    const end = new Date(endTime);
    const diff = end.getTime() - now.getTime();
    if (diff <= 0)
        return colors.discount;
    const minutes = Math.floor(diff / (1000 * 60));
    if (minutes <= 20)
        return colors.discount;
    if (minutes <= 60)
        return colors.warning;
    return colors.accent;
};
exports.getTimeColor = getTimeColor;
const formatDistance = (distanceKm) => {
    if (distanceKm < 1) {
        return `${Math.round(distanceKm * 1000)}m`;
    }
    return `${distanceKm.toFixed(1)}km`;
};
exports.formatDistance = formatDistance;
const formatDate = (date, locale = 'en') => {
    const d = new Date(date);
    const options = {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
    };
    return d.toLocaleDateString(locale === 'ar' ? 'ar-LY' : 'en-US', options);
};
exports.formatDate = formatDate;
const formatDateTime = (date, locale = 'en') => {
    const d = new Date(date);
    const options = {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
    };
    return d.toLocaleDateString(locale === 'ar' ? 'ar-LY' : 'en-US', options);
};
exports.formatDateTime = formatDateTime;
const getRelativeTime = (date, locale = 'en') => {
    const now = new Date();
    const d = new Date(date);
    const diff = now.getTime() - d.getTime();
    const seconds = Math.floor(diff / 1000);
    const minutes = Math.floor(seconds / 60);
    const hours = Math.floor(minutes / 60);
    const days = Math.floor(hours / 24);
    if (days > 0) {
        return locale === 'ar' ? `منذ ${days} يوم` : `${days} day${days > 1 ? 's' : ''} ago`;
    }
    else if (hours > 0) {
        return locale === 'ar' ? `منذ ${hours} ساعة` : `${hours} hour${hours > 1 ? 's' : ''} ago`;
    }
    else if (minutes > 0) {
        return locale === 'ar' ? `منذ ${minutes} دقيقة` : `${minutes} minute${minutes > 1 ? 's' : ''} ago`;
    }
    else {
        return locale === 'ar' ? 'الآن' : 'Just now';
    }
};
exports.getRelativeTime = getRelativeTime;
const isToday = (date) => {
    const today = new Date();
    const d = new Date(date);
    return today.getDate() === d.getDate() &&
        today.getMonth() === d.getMonth() &&
        today.getFullYear() === d.getFullYear();
};
exports.isToday = isToday;
const isTomorrow = (date) => {
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    const d = new Date(date);
    return tomorrow.getDate() === d.getDate() &&
        tomorrow.getMonth() === d.getMonth() &&
        tomorrow.getFullYear() === d.getFullYear();
};
exports.isTomorrow = isTomorrow;
//# sourceMappingURL=time.js.map
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.animations = exports.typography = exports.spacing = exports.elevation = exports.radius = exports.colors = void 0;
exports.colors = {
    primary: "#1A73E8", // Trust Blue
    discount: "#FF3B30", // Urgency Red
    accent: "#F9A825", // Joy Yellow
    bgLight: "#F8F9FA",
    bgDark: "#121212",
    text: "#212121",
    textMuted: "#757575",
    success: "#4CAF50",
    warning: "#FB8C00",
    info: "#0288D1",
    white: "#FFFFFF",
    black: "#000000",
    border: "#E0E0E0",
    shadow: "rgba(0, 0, 0, 0.1)",
};
exports.radius = 16;
exports.elevation = {
    low: 2,
    mid: 6,
    high: 12
};
exports.spacing = {
    xs: 4,
    sm: 8,
    md: 16,
    lg: 24,
    xl: 32,
    xxl: 48,
};
exports.typography = {
    h1: {
        fontSize: 32,
        fontWeight: 'bold',
        lineHeight: 40,
    },
    h2: {
        fontSize: 24,
        fontWeight: 'bold',
        lineHeight: 32,
    },
    h3: {
        fontSize: 20,
        fontWeight: '600',
        lineHeight: 28,
    },
    body: {
        fontSize: 16,
        fontWeight: 'normal',
        lineHeight: 24,
    },
    caption: {
        fontSize: 14,
        fontWeight: 'normal',
        lineHeight: 20,
    },
    small: {
        fontSize: 12,
        fontWeight: 'normal',
        lineHeight: 16,
    },
};
exports.animations = {
    fast: 120,
    normal: 200,
    slow: 320,
    spring: {
        damping: 15,
        stiffness: 150,
    },
};
//# sourceMappingURL=tokens.js.map
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.useRTL = exports.getRTLIcon = exports.getRTLStyle = exports.setupRTL = exports.isRTL = void 0;
const react_native_1 = require("react-native");
const appStore_1 = require("../state/appStore");
// RTL utility functions
const isRTL = (locale = 'en') => {
    return locale === 'ar';
};
exports.isRTL = isRTL;
const setupRTL = (locale) => {
    const rtl = (0, exports.isRTL)(locale);
    if (react_native_1.I18nManager.isRTL !== rtl) {
        react_native_1.I18nManager.forceRTL(rtl);
        // Note: In a real app, you'd need to restart the app for RTL changes to take effect
        // This is a limitation of React Native
    }
};
exports.setupRTL = setupRTL;
const getRTLStyle = (style, isRTL) => {
    if (!isRTL)
        return style;
    // Mirror horizontal properties for RTL
    const rtlStyle = { ...style };
    if (style.marginLeft !== undefined) {
        rtlStyle.marginRight = style.marginLeft;
        delete rtlStyle.marginLeft;
    }
    if (style.marginRight !== undefined) {
        rtlStyle.marginLeft = style.marginRight;
        delete rtlStyle.marginRight;
    }
    if (style.paddingLeft !== undefined) {
        rtlStyle.paddingRight = style.paddingLeft;
        delete rtlStyle.paddingLeft;
    }
    if (style.paddingRight !== undefined) {
        rtlStyle.paddingLeft = style.paddingRight;
        delete rtlStyle.paddingRight;
    }
    if (style.left !== undefined) {
        rtlStyle.right = style.left;
        delete rtlStyle.left;
    }
    if (style.right !== undefined) {
        rtlStyle.left = style.right;
        delete rtlStyle.right;
    }
    if (style.textAlign === 'left') {
        rtlStyle.textAlign = 'right';
    }
    else if (style.textAlign === 'right') {
        rtlStyle.textAlign = 'left';
    }
    return rtlStyle;
};
exports.getRTLStyle = getRTLStyle;
const getRTLIcon = (iconName, isRTL) => {
    if (!isRTL)
        return iconName;
    // Mirror common icons for RTL
    const rtlIcons = {
        'chevron-left': 'chevron-right',
        'chevron-right': 'chevron-left',
        'arrow-left': 'arrow-right',
        'arrow-right': 'arrow-left',
        'arrow-back': 'arrow-forward',
        'arrow-forward': 'arrow-back',
        'menu': 'menu', // Menu icon doesn't need mirroring
    };
    return rtlIcons[iconName] || iconName;
};
exports.getRTLIcon = getRTLIcon;
// Hook for RTL-aware styling
const useRTL = () => {
    const locale = (0, appStore_1.useAppStore)((state) => state.user.locale);
    const rtl = (0, exports.isRTL)(locale);
    return {
        isRTL: rtl,
        locale,
        rtlStyle: (style) => (0, exports.getRTLStyle)(style, rtl),
        rtlIcon: (iconName) => (0, exports.getRTLIcon)(iconName, rtl),
    };
};
exports.useRTL = useRTL;
//# sourceMappingURL=rtl.js.map
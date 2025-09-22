import { I18nManager } from 'react-native';
import { useAppStore } from '../state/appStore';

// RTL utility functions
export const isRTL = (locale: string = 'en'): boolean => {
  return locale === 'ar';
};

export const setupRTL = (locale: string) => {
  const rtl = isRTL(locale);
  if (I18nManager.isRTL !== rtl) {
    I18nManager.forceRTL(rtl);
    // Note: In a real app, you'd need to restart the app for RTL changes to take effect
    // This is a limitation of React Native
  }
};

export const getRTLStyle = (style: any, isRTL: boolean) => {
  if (!isRTL) return style;
  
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
  } else if (style.textAlign === 'right') {
    rtlStyle.textAlign = 'left';
  }
  
  return rtlStyle;
};

export const getRTLIcon = (iconName: string, isRTL: boolean): string => {
  if (!isRTL) return iconName;
  
  // Mirror common icons for RTL
  const rtlIcons: { [key: string]: string } = {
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

// Hook for RTL-aware styling
export const useRTL = () => {
  const locale = useAppStore((state) => state.user.locale);
  const rtl = isRTL(locale);
  
  return {
    isRTL: rtl,
    locale,
    rtlStyle: (style: any) => getRTLStyle(style, rtl),
    rtlIcon: (iconName: string) => getRTLIcon(iconName, rtl),
  };
};

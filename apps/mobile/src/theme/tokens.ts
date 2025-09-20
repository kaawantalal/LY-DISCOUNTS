export const colors = {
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

export const radius = 16;
export const elevation = { 
  low: 2, 
  mid: 6,
  high: 12 
};

export const spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 48,
};

export const typography = {
  h1: {
    fontSize: 32,
    fontWeight: 'bold' as const,
    lineHeight: 40,
  },
  h2: {
    fontSize: 24,
    fontWeight: 'bold' as const,
    lineHeight: 32,
  },
  h3: {
    fontSize: 20,
    fontWeight: '600' as const,
    lineHeight: 28,
  },
  body: {
    fontSize: 16,
    fontWeight: 'normal' as const,
    lineHeight: 24,
  },
  caption: {
    fontSize: 14,
    fontWeight: 'normal' as const,
    lineHeight: 20,
  },
  small: {
    fontSize: 12,
    fontWeight: 'normal' as const,
    lineHeight: 16,
  },
};

export const animations = {
  fast: 120,
  normal: 200,
  slow: 320,
  spring: {
    damping: 15,
    stiffness: 150,
  },
};

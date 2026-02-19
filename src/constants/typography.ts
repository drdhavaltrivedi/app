export const FontFamily = {
  regular: 'System',
  medium: 'System',
  semiBold: 'System',
  bold: 'System',
};

export const FontSize = {
  xs: 11,
  sm: 13,
  base: 15,
  md: 17,
  lg: 20,
  xl: 24,
  xxl: 30,
  xxxl: 36,
};

export const LineHeight = {
  tight: 1.2,
  normal: 1.5,
  relaxed: 1.75,
};

export const Typography = {
  h1: {
    fontSize: FontSize.xxxl,
    fontWeight: '700' as const,
    lineHeight: FontSize.xxxl * 1.2,
    letterSpacing: -0.5,
  },
  h2: {
    fontSize: FontSize.xxl,
    fontWeight: '700' as const,
    lineHeight: FontSize.xxl * 1.25,
  },
  h3: {
    fontSize: FontSize.xl,
    fontWeight: '600' as const,
    lineHeight: FontSize.xl * 1.3,
  },
  h4: {
    fontSize: FontSize.lg,
    fontWeight: '600' as const,
    lineHeight: FontSize.lg * 1.4,
  },
  body: {
    fontSize: FontSize.base,
    fontWeight: '400' as const,
    lineHeight: FontSize.base * 1.6,
  },
  bodyMedium: {
    fontSize: FontSize.base,
    fontWeight: '500' as const,
    lineHeight: FontSize.base * 1.6,
  },
  caption: {
    fontSize: FontSize.sm,
    fontWeight: '400' as const,
    lineHeight: FontSize.sm * 1.5,
  },
  label: {
    fontSize: FontSize.xs,
    fontWeight: '600' as const,
    letterSpacing: 0.5,
    textTransform: 'uppercase' as const,
  },
};

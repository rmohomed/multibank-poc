export const spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
};

export const radii = {
  sm: 4,
  md: 8,
  lg: 12,
  pill: 999,
};

export const typography = {
  heading: {
    fontSize: 24,
    fontWeight: '600' as const,
  },
  title: {
    fontSize: 20,
    fontWeight: '500' as const,
  },
  body: {
    fontSize: 16,
    fontWeight: '400' as const,
  },
  caption: {
    fontSize: 13,
    fontWeight: '400' as const,
  },
};

export type ThemeTokens = {
  spacing: typeof spacing;
  radii: typeof radii;
  typography: typeof typography;
};

export const tokens: ThemeTokens = {
  spacing,
  radii,
  typography,
};


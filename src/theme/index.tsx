import React, { createContext, useContext, PropsWithChildren, useMemo } from 'react';
import { ColorSchemeName } from 'react-native';

import { tokens } from './tokens';

export type TenantBranding = {
  name: string;
  primaryColor: string;
  backgroundColor: string;
  textColor: string;
};

export type AppTheme = {
  colors: {
    primary: string;
    background: string;
    text: string;
    card: string;
    border: string;
    muted: string;
  };
  tokens: typeof tokens;
  tenant: Pick<TenantBranding, 'name'>;
};

type ThemeContextValue = {
  theme: AppTheme;
  colorScheme: ColorSchemeName;
};

const ThemeContext = createContext<ThemeContextValue | undefined>(undefined);

export function makeThemeForTenant(branding: TenantBranding, colorScheme: ColorSchemeName): AppTheme {
  const isDark = colorScheme === 'dark';

  return {
    colors: {
      primary: branding.primaryColor,
      background: isDark ? '#050816' : branding.backgroundColor,
      text: isDark ? '#f5f5f5' : branding.textColor,
      card: isDark ? '#111827' : '#ffffff',
      border: isDark ? '#1f2937' : '#e5e7eb',
      muted: isDark ? '#6b7280' : '#9ca3af',
    },
    tokens,
    tenant: {
      name: branding.name,
    },
  };
}

type ThemeProviderProps = PropsWithChildren<{
  theme: AppTheme;
  colorScheme: ColorSchemeName;
}>;

export function ThemeProvider({ theme, colorScheme, children }: ThemeProviderProps) {
  const value = useMemo(
    () => ({
      theme,
      colorScheme,
    }),
    [theme, colorScheme],
  );

  return React.createElement(ThemeContext.Provider, { value }, children);
}

export function useAppTheme() {
  const ctx = useContext(ThemeContext);

  if (!ctx) {
    throw new Error('useAppTheme must be used within ThemeProvider');
  }

  return ctx;
}


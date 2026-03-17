import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import 'react-native-reanimated';
import { useEffect } from 'react';

import { useColorScheme } from '@/hooks/use-color-scheme';
import { ThemeProvider, makeThemeForTenant } from '@/src/theme';
import { getActiveTenant } from '@/tenants';
import { AuthProvider } from '@/src/features/auth/AuthContext';
import { initializeSslPinning } from '@/src/api/sslPinning';

export const unstable_settings = {
  anchor: '(public)',
};

export default function RootLayout() {
  const colorScheme = useColorScheme();
  const tenant = getActiveTenant();
  const theme = makeThemeForTenant(tenant.branding, colorScheme);

  useEffect(() => {
    initializeSslPinning(tenant.sslPins);
  }, [tenant.sslPins]);

  return (
    <AuthProvider>
      <ThemeProvider theme={theme} colorScheme={colorScheme}>
        <Stack screenOptions={{ headerShown: false }}>
          <Stack.Screen name="(public)" />
          <Stack.Screen name="(private)" />
        </Stack>
        <StatusBar style="auto" />
      </ThemeProvider>
    </AuthProvider>
  );
}


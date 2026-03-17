import { Redirect, Stack } from 'expo-router';

import { useAuth } from '@/src/features/auth/AuthContext';

export default function PrivateLayout() {
  const { isAuthenticated } = useAuth();

  if (!isAuthenticated) {
    return <Redirect href="/(public)/login" />;
  }

  return (
    <Stack>
      <Stack.Screen name="dashboard/index" options={{ title: 'Dashboard' }} />
      <Stack.Screen name="accounts/index" options={{ title: 'Accounts' }} />
      <Stack.Screen name="transactions/[accountId]" options={{ title: 'Transactions' }} />
      <Stack.Screen name="settings/index" options={{ title: 'Settings' }} />
    </Stack>
  );
}


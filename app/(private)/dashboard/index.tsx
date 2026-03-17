import { Link } from 'expo-router';
import { StyleSheet, View } from 'react-native';

import { useAuth } from '@/src/features/auth/AuthContext';
import { useAccounts } from '@/src/features/accounts/useAccounts';
import { getActiveTenant } from '@/tenants';
import { Button } from '@/src/theme/components/Button';
import { Card } from '@/src/theme/components/Card';
import { Screen } from '@/src/theme/components/Screen';
import { Tag } from '@/src/theme/components/Tag';
import { Text } from '@/src/theme/components/Text';

export default function DashboardScreen() {
  const tenant = getActiveTenant();
  const { user, logout } = useAuth();
  const { accounts } = useAccounts();
  const totalBalance = accounts.reduce((sum, account) => sum + account.balance, 0);

  return (
    <Screen>
      <View style={styles.header}>
        <Text variant="heading">Welcome, {user?.displayName ?? 'User'}</Text>
        <Tag label={tenant.branding.name} />
      </View>

      <Card style={styles.card}>
        <Text variant="caption">Total balance</Text>
        <Text variant="heading">${totalBalance.toFixed(2)}</Text>
      </Card>

      <View style={styles.actions}>
        <Link href="/(private)/accounts" asChild>
          <Button label="View accounts" />
        </Link>
        <Link href="/(private)/settings" asChild>
          <Button label="Open settings" />
        </Link>
        <Button label="Logout" onPress={() => void logout()} />
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  header: {
    gap: 12,
    marginBottom: 16,
  },
  card: {
    marginBottom: 16,
    gap: 6,
  },
  actions: {
    gap: 12,
  },
});


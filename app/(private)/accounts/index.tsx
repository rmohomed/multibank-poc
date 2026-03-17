import { Link } from 'expo-router';
import { FlatList, RefreshControl, StyleSheet, View } from 'react-native';

import { useAccounts } from '@/src/features/accounts/useAccounts';
import { Card } from '@/src/theme/components/Card';
import { Screen } from '@/src/theme/components/Screen';
import { Text } from '@/src/theme/components/Text';

export default function AccountsScreen() {
  const { accounts, loading, refresh } = useAccounts();

  return (
    <Screen>
      <Text variant="heading" style={styles.heading}>
        Accounts
      </Text>

      <FlatList
        data={accounts}
        keyExtractor={(item) => item.id}
        refreshControl={<RefreshControl refreshing={loading} onRefresh={() => void refresh()} />}
        renderItem={({ item }) => (
          <Link href={`/(private)/transactions/${item.id}`} asChild>
            <Card style={styles.card}>
              <View style={styles.row}>
                <Text variant="title">{item.name}</Text>
                <Text>${item.balance.toFixed(2)}</Text>
              </View>
              <Text variant="caption">
                {item.type.toUpperCase()} {item.maskedNumber}
              </Text>
            </Card>
          </Link>
        )}
      />
    </Screen>
  );
}

const styles = StyleSheet.create({
  heading: {
    marginBottom: 12,
  },
  card: {
    marginBottom: 10,
    gap: 6,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
});


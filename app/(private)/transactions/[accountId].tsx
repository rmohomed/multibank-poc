import { useLocalSearchParams } from 'expo-router';
import { FlatList, StyleSheet } from 'react-native';

import { useTransactions } from '@/src/features/transactions/useTransactions';
import { Card } from '@/src/theme/components/Card';
import { Screen } from '@/src/theme/components/Screen';
import { Text } from '@/src/theme/components/Text';

export default function TransactionsScreen() {
  const { accountId } = useLocalSearchParams<{ accountId: string }>();
  const { transactions } = useTransactions(accountId);

  return (
    <Screen>
      <Text variant="heading" style={styles.heading}>
        Transactions
      </Text>
      <Text variant="caption" style={styles.sub}>
        Account: {accountId}
      </Text>
      <FlatList
        data={transactions}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <Card style={styles.card}>
            <Text variant="title">{item.description}</Text>
            <Text variant="caption">
              {item.category} - {item.date}
            </Text>
            <Text>{item.amount.toFixed(2)}</Text>
          </Card>
        )}
      />
    </Screen>
  );
}

const styles = StyleSheet.create({
  heading: {
    marginBottom: 6,
  },
  sub: {
    marginBottom: 12,
  },
  card: {
    marginBottom: 10,
    gap: 6,
  },
});


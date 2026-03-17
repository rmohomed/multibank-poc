import { StyleSheet, View } from 'react-native';

import { getApiBaseUrl } from '@/src/lib/env';
import { getActiveTenant } from '@/tenants';
import { getActivePins } from '@/src/api/sslPinning';
import { useSslTesting } from '@/src/features/settings/useSslTesting';
import { Button } from '@/src/theme/components/Button';
import { Card } from '@/src/theme/components/Card';
import { Screen } from '@/src/theme/components/Screen';
import { Text } from '@/src/theme/components/Text';

export default function SettingsScreen() {
  const tenant = getActiveTenant();
  const pins = getActivePins();
  const { result, loading, runPositive, runNegative } = useSslTesting();

  return (
    <Screen>
      <Text variant="heading" style={styles.heading}>
        Settings
      </Text>

      <Card style={styles.card}>
        <Text variant="title">Tenant</Text>
        <Text>{tenant.branding.name}</Text>
        <Text variant="caption">Key: {tenant.branding.key}</Text>
        <Text variant="caption">API URL: {getApiBaseUrl() ?? tenant.config.apiBaseUrl}</Text>
      </Card>

      <Card style={styles.card}>
        <Text variant="title">SSL Pinning</Text>
        <Text variant="caption">Pinned hosts: {Object.keys(pins?.hosts ?? {}).join(', ') || 'None'}</Text>
        <View style={styles.buttons}>
          <Button label="Test secure call" loading={loading} onPress={() => void runPositive()} />
          <Button label="Test invalid certificate" loading={loading} onPress={() => void runNegative()} />
        </View>
        {result ? (
          <Text variant="caption">
            Last result: {result.success ? 'success' : 'failure'} ({result.type}) at {result.at}
          </Text>
        ) : null}
      </Card>
    </Screen>
  );
}

const styles = StyleSheet.create({
  heading: {
    marginBottom: 12,
  },
  card: {
    marginBottom: 12,
    gap: 10,
  },
  buttons: {
    gap: 10,
  },
});


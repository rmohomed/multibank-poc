import { useRouter } from 'expo-router';
import { useState } from 'react';
import { Alert, Image, StyleSheet, Text, TextInput, View } from 'react-native';

import { Button } from '@/src/theme/components/Button';
import { useAppTheme } from '@/src/theme';
import { TENANTS } from '@/tenants';
import { getTenantKey } from '@/src/lib/env';
import { useAuth } from '@/src/features/auth/AuthContext';

export default function LoginScreen() {
  const router = useRouter();
  const { login } = useAuth();
  const [email, setEmail] = useState('demo@multibank.com');
  const [password, setPassword] = useState('password');
  const [loading, setLoading] = useState(false);
  const {
    theme: { colors, tokens },
  } = useAppTheme();
  const tenantKey = getTenantKey() ?? 'tenantA';
  const tenant = TENANTS[tenantKey];

  const onSignIn = async () => {
    if (!email || !password) {
      Alert.alert('Missing details', 'Please enter email and password.');
      return;
    }

    setLoading(true);
    try {
      await login(email, password);
      router.replace('/(private)/dashboard');
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={[styles.container, { backgroundColor: colors.background, padding: tokens.spacing.lg }]}>
      <View style={styles.header}>
        <Image source={tenant.branding.logo} style={styles.logo} resizeMode="contain" />
        <Text style={[styles.title, { color: colors.text }]}>{tenant.branding.name}</Text>
      </View>

      <View style={styles.form}>
        <Text style={[styles.label, { color: colors.muted }]}>Email</Text>
        <TextInput
          placeholder="you@example.com"
          placeholderTextColor={colors.muted}
          keyboardType="email-address"
          autoCapitalize="none"
          value={email}
          onChangeText={setEmail}
          style={[styles.input, { borderColor: colors.border, color: colors.text }]}
        />

        <Text style={[styles.label, { color: colors.muted }]}>Password</Text>
        <TextInput
          placeholder="••••••••"
          placeholderTextColor={colors.muted}
          secureTextEntry
          value={password}
          onChangeText={setPassword}
          style={[styles.input, { borderColor: colors.border, color: colors.text }]}
        />

        <View style={{ marginTop: tokens.spacing.xl }}>
          <Button label="Sign in" loading={loading} onPress={onSignIn} />
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
  },
  header: {
    alignItems: 'center',
    marginBottom: 32,
  },
  logo: {
    width: 96,
    height: 96,
    marginBottom: 16,
  },
  title: {
    fontSize: 24,
    fontWeight: '600',
  },
  form: {
    gap: 12,
  },
  label: {
    fontSize: 14,
    fontWeight: '500',
  },
  input: {
    borderWidth: 1,
    borderRadius: 999,
    paddingHorizontal: 16,
    paddingVertical: 12,
    fontSize: 16,
  },
});


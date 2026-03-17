import type { ExpoConfig } from '@expo/config-types';

import { createBaseConfig } from './app.config.base.ts';
import { loadTenantEnv } from './tenant-env.ts';
import { tenantASslPins } from '../tenants/tenantA/sslPins.ts';

export function createTenantAConfig(): ExpoConfig {
  const env = loadTenantEnv('tenantA');
  const config = createBaseConfig();

  return {
    ...config,
    name: 'Bank A Mobile',
    slug: 'multibank-tenant-a',
    ios: {
      ...config.ios,
      bundleIdentifier: 'com.fintilect.multibank.tenanta',
    },
    android: {
      ...config.android,
      package: 'com.fintilect.multibank.tenanta',
    },
    extra: {
      ...config.extra,
      tenant: 'tenantA',
      apiBaseUrl: env.API_BASE_URL ?? 'https://api.tenanta.bank.local',
      sslPins: tenantASslPins,
      logLevel: env.LOG_LEVEL ?? 'info',
    },
  };
}


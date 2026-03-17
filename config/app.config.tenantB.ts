import type { ExpoConfig } from '@expo/config-types';

import { createBaseConfig } from './app.config.base.ts';
import { loadTenantEnv } from './tenant-env.ts';
import { tenantBSslPins } from '../tenants/tenantB/sslPins.ts';

export function createTenantBConfig(): ExpoConfig {
  const env = loadTenantEnv('tenantB');
  const config = createBaseConfig();

  return {
    ...config,
    name: 'Credit Union B',
    slug: 'multibank-tenant-b',
    ios: {
      ...config.ios,
      bundleIdentifier: 'com.fintilect.multibank.tenantb',
    },
    android: {
      ...config.android,
      package: 'com.fintilect.multibank.tenantb',
    },
    extra: {
      ...config.extra,
      tenant: 'tenantB',
      apiBaseUrl: env.API_BASE_URL ?? 'https://api.tenantb.bank.local',
      sslPins: tenantBSslPins,
      logLevel: env.LOG_LEVEL ?? 'info',
    },
  };
}


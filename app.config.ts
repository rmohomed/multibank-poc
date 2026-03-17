import type { ExpoConfig } from '@expo/config-types';

import { createTenantAConfig } from './config/app.config.tenantA.ts';
import { createTenantBConfig } from './config/app.config.tenantB.ts';
import { resolveTenantKey } from './config/tenant-env.ts';

export default (): ExpoConfig => {
  const tenant = resolveTenantKey(process.env.EXPO_APP_ENV);

  return tenant === 'tenantB' ? createTenantBConfig() : createTenantAConfig();
};


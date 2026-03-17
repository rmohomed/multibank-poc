import { getActiveTenant } from '@/tenants';
import { createApiClient } from '@/src/api/client';
import { getAccountsForTenant } from '@/src/features/accounts/data';

export async function fetchAccounts() {
  const tenant = getActiveTenant();
  const client = createApiClient(tenant.config.apiBaseUrl);

  return client.request('/accounts', async () => getAccountsForTenant(tenant.branding.key));
}


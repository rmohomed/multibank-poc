import { getActiveTenant } from '@/tenants';
import { createApiClient } from '@/src/api/client';
import { getTransactionsForTenant } from '@/src/features/transactions/data';

export async function fetchTransactions(accountId?: string) {
  const tenant = getActiveTenant();
  const client = createApiClient(tenant.config.apiBaseUrl);

  return client.request('/transactions', async () => {
    const all = await getTransactionsForTenant(tenant.branding.key);

    if (!accountId) {
      return all;
    }

    return all.filter((tx) => tx.accountId === accountId);
  });
}


import type { TenantKey } from '@/tenants';

import type { Account } from './types';

const accountData: Record<TenantKey, Account[]> = {
  tenantA: [
    {
      id: 'a-checking',
      name: 'Primary Checking',
      type: 'checking',
      maskedNumber: '**** 1204',
      balance: 7245.13,
      currency: 'USD',
    },
    {
      id: 'a-savings',
      name: 'Rainy Day Savings',
      type: 'savings',
      maskedNumber: '**** 4431',
      balance: 15321.44,
      currency: 'USD',
    },
  ],
  tenantB: [
    {
      id: 'b-checking',
      name: 'Main Account',
      type: 'checking',
      maskedNumber: '**** 1043',
      balance: 4250.88,
      currency: 'USD',
    },
    {
      id: 'b-credit',
      name: 'Rewards Card',
      type: 'credit',
      maskedNumber: '**** 9081',
      balance: -540.22,
      currency: 'USD',
    },
  ],
};

export async function getAccountsForTenant(tenant: TenantKey): Promise<Account[]> {
  return accountData[tenant];
}


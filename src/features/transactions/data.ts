import type { TenantKey } from '@/tenants';

import type { Transaction } from './types';

const transactionData: Record<TenantKey, Transaction[]> = {
  tenantA: [
    {
      id: 'ta-1',
      accountId: 'a-checking',
      description: 'Payroll Deposit',
      amount: 3200,
      date: '2026-03-15',
      category: 'income',
    },
    {
      id: 'ta-2',
      accountId: 'a-checking',
      description: 'Grocery Market',
      amount: -83.55,
      date: '2026-03-14',
      category: 'shopping',
    },
  ],
  tenantB: [
    {
      id: 'tb-1',
      accountId: 'b-checking',
      description: 'Utility Bill',
      amount: -129.1,
      date: '2026-03-13',
      category: 'bills',
    },
    {
      id: 'tb-2',
      accountId: 'b-credit',
      description: 'Coffee Shop',
      amount: -12.65,
      date: '2026-03-12',
      category: 'food',
    },
  ],
};

export async function getTransactionsForTenant(tenant: TenantKey): Promise<Transaction[]> {
  return transactionData[tenant];
}


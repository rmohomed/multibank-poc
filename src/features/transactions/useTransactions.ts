import { useCallback, useEffect, useState } from 'react';

import { fetchTransactions } from '@/src/api/endpoints/transactions';

import type { Transaction } from './types';

export function useTransactions(accountId?: string) {
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [loading, setLoading] = useState(false);

  const refresh = useCallback(async () => {
    setLoading(true);
    try {
      const data = await fetchTransactions(accountId);
      setTransactions(data);
    } finally {
      setLoading(false);
    }
  }, [accountId]);

  useEffect(() => {
    void refresh();
  }, [refresh]);

  return {
    transactions,
    loading,
    refresh,
  };
}


import { useState } from 'react';

import {
  getLastSslTestResult,
  runNegativeSslTest,
  runPositiveSslTest,
  type SslTestResult,
} from '@/src/api/sslPinning';

export function useSslTesting() {
  const [result, setResult] = useState<SslTestResult | null>(getLastSslTestResult());
  const [loading, setLoading] = useState(false);

  const runPositive = async () => {
    setLoading(true);
    try {
      const next = await runPositiveSslTest();
      setResult(next);
    } finally {
      setLoading(false);
    }
  };

  const runNegative = async () => {
    setLoading(true);
    try {
      const next = await runNegativeSslTest();
      setResult(next);
    } finally {
      setLoading(false);
    }
  };

  return {
    result,
    loading,
    runPositive,
    runNegative,
  };
}


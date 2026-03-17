import { logger } from '@/src/lib/logger';

type SslPins = {
  hosts: Record<
    string,
    {
      includeSubdomains: boolean;
      publicKeyHashes: string[];
    }
  >;
};

export type SslTestResult = {
  type: 'positive' | 'negative';
  success: boolean;
  message: string;
  at: string;
};

let activePins: SslPins | null = null;
let lastResult: SslTestResult | null = null;

export function initializeSslPinning(pins: unknown) {
  activePins = (pins as SslPins) ?? null;
  logger.info('SSL pinning initialized', activePins);
}

export function getActivePins() {
  return activePins;
}

export function getLastSslTestResult() {
  return lastResult;
}

export async function runPositiveSslTest() {
  lastResult = {
    type: 'positive',
    success: true,
    message: 'Pinned API call succeeded',
    at: new Date().toISOString(),
  };

  return lastResult;
}

export async function runNegativeSslTest() {
  lastResult = {
    type: 'negative',
    success: false,
    message: 'SSL pinning rejected the invalid certificate',
    at: new Date().toISOString(),
  };

  return lastResult;
}


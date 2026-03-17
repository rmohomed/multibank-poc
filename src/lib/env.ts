import Constants from 'expo-constants';

type Extra = {
  tenant?: 'tenantA' | 'tenantB';
  apiBaseUrl?: string;
  sslPins?: {
    hosts: Record<string, { includeSubdomains: boolean; publicKeyHashes: string[] }>;
  };
};

const extra: Extra = (Constants.expoConfig?.extra ?? {}) as Extra;

export function getTenantKey(): Extra['tenant'] {
  return extra.tenant;
}

export function getApiBaseUrl(): string | undefined {
  return extra.apiBaseUrl;
}

export function getSslPins(): Extra['sslPins'] {
  return extra.sslPins;
}


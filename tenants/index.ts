import { tenantABranding } from './tenantA/branding';
import { tenantAConfig } from './tenantA/config';
import { tenantASslPins } from './tenantA/sslPins';
import { tenantBBranding } from './tenantB/branding';
import { tenantBConfig } from './tenantB/config';
import { tenantBSslPins } from './tenantB/sslPins';
import { getTenantKey as getTenantKeyFromEnv } from '@/src/lib/env';

export type TenantKey = 'tenantA' | 'tenantB';

export type TenantSslPins = {
  hosts: Record<string, { includeSubdomains: boolean; publicKeyHashes: string[] }>;
};

export type TenantBranding = {
  key: TenantKey;
  name: string;
  primaryColor: string;
  backgroundColor: string;
  textColor: string;
  logo: number;
};

export type TenantConfig = {
  apiBaseUrl: string;
  features: {
    showCreditCards: boolean;
  };
};

export type TenantDefinition = {
  branding: TenantBranding;
  config: TenantConfig;
  sslPins: TenantSslPins;
};

export const TENANTS: Record<TenantKey, TenantDefinition> = {
  tenantA: {
    branding: tenantABranding,
    config: tenantAConfig,
    sslPins: tenantASslPins,
  },
  tenantB: {
    branding: tenantBBranding,
    config: tenantBConfig,
    sslPins: tenantBSslPins,
  },
};

export function isTenantKey(value: string): value is TenantKey {
  return value === 'tenantA' || value === 'tenantB';
}

export function getTenantConfig(key: TenantKey) {
  return TENANTS[key];
}

export function getActiveTenant(): TenantDefinition {
  const key = getTenantKeyFromEnv();

  if (key && isTenantKey(key)) {
    return TENANTS[key];
  }

  return TENANTS.tenantA;
}


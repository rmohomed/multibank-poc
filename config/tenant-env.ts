import fs from 'node:fs';
import path from 'node:path';

import type { TenantKey } from '../tenants/index.ts';

function parseEnvFile(filePath: string): Record<string, string> {
  if (!fs.existsSync(filePath)) {
    return {};
  }

  const raw = fs.readFileSync(filePath, 'utf8');
  const lines = raw.split('\n');
  const parsed: Record<string, string> = {};

  for (const line of lines) {
    const trimmed = line.trim();

    if (!trimmed || trimmed.startsWith('#')) {
      continue;
    }

    const idx = trimmed.indexOf('=');

    if (idx <= 0) {
      continue;
    }

    const key = trimmed.slice(0, idx).trim();
    const value = trimmed.slice(idx + 1).trim();
    parsed[key] = value;
  }

  return parsed;
}

export function resolveTenantKey(raw?: string): TenantKey {
  return raw === 'tenantB' ? 'tenantB' : 'tenantA';
}

export function loadTenantEnv(tenant: TenantKey) {
  const root = process.cwd();
  const baseEnv = parseEnvFile(path.join(root, '.env.base'));
  const tenantEnv = parseEnvFile(path.join(root, `.env.${tenant}`));

  return {
    ...baseEnv,
    ...tenantEnv,
  };
}


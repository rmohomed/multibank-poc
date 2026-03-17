import { getActiveTenant } from '@/tenants';
import { createApiClient } from '@/src/api/client';

type LoginPayload = {
  email: string;
  password: string;
};

export async function login(payload: LoginPayload) {
  const tenant = getActiveTenant();
  const client = createApiClient(tenant.config.apiBaseUrl);

  return client.request(
    '/auth/login',
    async () => ({
      token: `${tenant.branding.key}-mock-token`,
      displayName: payload.email.split('@')[0] || 'Demo User',
    }),
    { method: 'POST' },
  );
}


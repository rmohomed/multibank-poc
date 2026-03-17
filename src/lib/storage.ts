const AUTH_TOKEN_KEY = 'multibank_auth_token';
const TENANT_KEY = 'multibank_tenant_key';
const memoryStore = new Map<string, string>();

async function setValue(key: string, value: string) {
  memoryStore.set(key, value);

  if (typeof localStorage !== 'undefined') {
    localStorage.setItem(key, value);
  }
}

async function getValue(key: string) {
  if (memoryStore.has(key)) {
    return memoryStore.get(key) ?? null;
  }

  if (typeof localStorage !== 'undefined') {
    return localStorage.getItem(key);
  }

  return null;
}

async function removeValue(key: string) {
  memoryStore.delete(key);

  if (typeof localStorage !== 'undefined') {
    localStorage.removeItem(key);
  }
}

export async function saveAuthToken(token: string) {
  await setValue(AUTH_TOKEN_KEY, token);
}

export async function getAuthToken() {
  return getValue(AUTH_TOKEN_KEY);
}

export async function clearAuthToken() {
  await removeValue(AUTH_TOKEN_KEY);
}

export async function saveTenantKey(key: string) {
  await setValue(TENANT_KEY, key);
}

export async function getTenantKeyFromStorage() {
  return getValue(TENANT_KEY);
}


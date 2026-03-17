import React, { createContext, PropsWithChildren, useContext, useMemo, useState } from 'react';

import { login as loginEndpoint } from '@/src/api/endpoints/auth';
import { clearAuthToken, saveAuthToken } from '@/src/lib/storage';

type User = {
  displayName: string;
  email: string;
};

type AuthContextValue = {
  isAuthenticated: boolean;
  user: User | null;
  login: (email: string, password: string) => Promise<void>;
  logout: () => Promise<void>;
};

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

export function AuthProvider({ children }: PropsWithChildren) {
  const [user, setUser] = useState<User | null>(null);

  const value = useMemo<AuthContextValue>(
    () => ({
      isAuthenticated: Boolean(user),
      user,
      login: async (email: string, password: string) => {
        const response = await loginEndpoint({ email, password });
        await saveAuthToken(response.token);
        setUser({
          displayName: response.displayName,
          email,
        });
      },
      logout: async () => {
        await clearAuthToken();
        setUser(null);
      },
    }),
    [user],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);

  if (!ctx) {
    throw new Error('useAuth must be used within AuthProvider');
  }

  return ctx;
}


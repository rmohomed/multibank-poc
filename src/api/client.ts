import { logger } from '@/src/lib/logger';

type RequestOptions = {
  method?: 'GET' | 'POST';
};

export function createApiClient(apiBaseUrl: string) {
  return {
    async request<T>(path: string, execute: () => Promise<T>, options?: RequestOptions): Promise<T> {
      logger.debug('API request', {
        baseUrl: apiBaseUrl,
        path,
        method: options?.method ?? 'GET',
      });

      return execute();
    },
  };
}


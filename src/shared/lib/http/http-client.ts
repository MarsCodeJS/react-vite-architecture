import { env } from '@/shared/config/env';
import { handleUnauthorized, withAuthHeader } from '@/shared/lib/http/auth-interceptor';

interface HttpRequestOptions extends RequestInit {
  query?: Record<string, string | number | boolean | undefined>;
}

const buildUrl = (path: string, query?: HttpRequestOptions['query']): string => {
  const normalizedBaseUrl = env.apiBaseUrl.replace(/\/$/, '');
  const normalizedPath = path.startsWith('/') ? path : `/${path}`;
  const url = new URL(`${normalizedBaseUrl}${normalizedPath}`, window.location.origin);

  if (query) {
    Object.entries(query).forEach(([key, value]) => {
      if (value !== undefined) {
        url.searchParams.set(key, String(value));
      }
    });
  }

  return `${url.pathname}${url.search}`;
};

const request = async <TResponse>(path: string, options: HttpRequestOptions = {}): Promise<TResponse> => {
  const response = handleUnauthorized(
    await fetch(buildUrl(path, options.query), withAuthHeader(options)),
  );

  if (!response.ok) {
    throw new Error(`Request failed with status ${response.status}`);
  }

  if (response.status === 204) {
    return undefined as TResponse;
  }

  return (await response.json()) as TResponse;
};

export const httpClient = {
  get: <TResponse>(path: string, options?: HttpRequestOptions): Promise<TResponse> => {
    return request<TResponse>(path, { ...options, method: 'GET' });
  },
  post: <TResponse, TBody>(path: string, body: TBody, options?: HttpRequestOptions): Promise<TResponse> => {
    return request<TResponse>(path, {
      ...options,
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        ...options?.headers,
      },
      body: JSON.stringify(body),
    });
  },
};

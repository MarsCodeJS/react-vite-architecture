import { clearAccessToken, getAccessToken } from '@/shared/lib/http/token-storage';

export interface RequestOptions extends RequestInit {
  baseUrl?: string;
}

export const withAuthHeader = (init: RequestOptions = {}): RequestInit => {
  const token = getAccessToken();
  const headers = new Headers(init.headers);

  if (token) {
    headers.set('Authorization', `Bearer ${token}`);
  }

  return {
    ...init,
    headers,
  };
};

export const handleUnauthorized = (response: Response): Response => {
  if (response.status === 401) {
    clearAccessToken();
  }

  return response;
};

import { httpClient } from '@/shared/lib/http/http-client';
import type { AuthSession, LoginInput } from '@/features/auth/model/auth-schema';

export const authApi = {
  login: (payload: LoginInput): Promise<AuthSession> => {
    return httpClient.post<AuthSession, LoginInput>('/auth/login', payload);
  },
};

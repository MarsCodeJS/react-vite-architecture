import { useMutation } from '@tanstack/react-query';
import { authApi } from '@/features/auth/infrastructure/auth-api';
import type { LoginInput } from '@/features/auth/model/auth-schema';
import { setAccessToken } from '@/shared/lib/http/token-storage';

export const useLogin = () => {
  return useMutation({
    mutationFn: (payload: LoginInput) => authApi.login(payload),
    onSuccess: (session) => {
      setAccessToken(session.accessToken);
    },
  });
};

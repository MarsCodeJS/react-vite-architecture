import type { PropsWithChildren } from 'react';
import { Navigate } from '@tanstack/react-router';
import { getAccessToken } from '@/shared/lib/http/token-storage';

export const RequireAuth = ({ children }: PropsWithChildren) => {
  if (!getAccessToken()) {
    return <Navigate to="/login" />;
  }

  return <>{children}</>;
};

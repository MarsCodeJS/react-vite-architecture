import { RouterProvider } from '@tanstack/react-router';
import { router } from '@/app/router/route-config';

export const AppRouterProvider = () => {
  return <RouterProvider router={router} />;
};

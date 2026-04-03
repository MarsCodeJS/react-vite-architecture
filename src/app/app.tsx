import { QueryProvider } from '@/app/providers/query-provider';
import { AppRouterProvider } from '@/app/providers/router-provider';

export const App = () => {
  return (
    <div data-testid="app-root">
      <QueryProvider>
        <AppRouterProvider />
      </QueryProvider>
    </div>
  );
};

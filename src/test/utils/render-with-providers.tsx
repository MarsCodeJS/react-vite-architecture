import type { ReactElement } from 'react';
import { render } from '@testing-library/react';
import { QueryProvider } from '@/app/providers/query-provider';

export const renderWithProviders = (ui: ReactElement) => {
  return render(<QueryProvider>{ui}</QueryProvider>);
};

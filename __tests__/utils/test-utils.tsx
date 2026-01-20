import React from 'react';
import { render, RenderOptions } from '@testing-library/react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { NextIntlClientProvider } from 'next-intl';

// Create a test query client
function createTestQueryClient() {
  return new QueryClient({
    defaultOptions: {
      queries: {
        retry: false,
        cacheTime: 0,
      },
      mutations: {
        retry: false,
      },
    },
  });
}

// Test messages for i18n
const testMessages = {
  common: {
    welcome: 'Welcome',
    loading: 'Loading...',
    error: 'Error',
    success: 'Success',
  },
};

interface AllTheProvidersProps {
  children: React.ReactNode;
  queryClient?: QueryClient;
  locale?: string;
  messages?: Record<string, unknown>;
}

function AllTheProviders({
  children,
  queryClient = createTestQueryClient(),
  locale = 'en',
  messages = testMessages,
}: AllTheProvidersProps) {
  return (
    <QueryClientProvider client={queryClient}>
      <NextIntlClientProvider locale={locale} messages={messages}>
        {children}
      </NextIntlClientProvider>
    </QueryClientProvider>
  );
}

interface CustomRenderOptions extends Omit<RenderOptions, 'wrapper'> {
  queryClient?: QueryClient;
  locale?: string;
  messages?: Record<string, unknown>;
}

export function renderWithProviders(
  ui: React.ReactElement,
  {
    queryClient,
    locale,
    messages,
    ...renderOptions
  }: CustomRenderOptions = {}
) {
  function Wrapper({ children }: { children: React.ReactNode }) {
    return (
      <AllTheProviders
        queryClient={queryClient}
        locale={locale}
        messages={messages}
      >
        {children}
      </AllTheProviders>
    );
  }

  return render(ui, { wrapper: Wrapper, ...renderOptions });
}

// Re-export everything from React Testing Library
export * from '@testing-library/react';
export { renderWithProviders as render };

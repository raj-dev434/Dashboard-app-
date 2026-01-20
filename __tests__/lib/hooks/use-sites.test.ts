import { renderHook, waitFor } from '@testing-library/react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { useSites, useSite } from '@/lib/hooks/use-sites';
import { apiClient } from '@/lib/api';

jest.mock('@/lib/api', () => ({
  apiClient: {
    get: jest.fn(),
    post: jest.fn(),
    put: jest.fn(),
    delete: jest.fn(),
  },
  API_ENDPOINTS: {
    SITES: {
      LIST: '/api/sites',
      GET: (id: string) => `/api/sites/${id}`,
      CREATE: '/api/sites',
      CONNECT: (id: string) => `/api/sites/${id}/connect`,
      TEST_CONNECTION: (id: string) => `/api/sites/${id}/test-connection`,
      UPDATE: (id: string) => `/api/sites/${id}`,
      DELETE: (id: string) => `/api/sites/${id}`,
    },
  },
}));

const createWrapper = () => {
  const queryClient = new QueryClient({
    defaultOptions: {
      queries: { retry: false },
    },
  });
  return ({ children }: { children: React.ReactNode }) => (
    <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
  );
};

describe('useSites', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('fetches sites list', async () => {
    const mockSites = {
      data: [
        {
          id: '1',
          domain: 'example.com',
          url: 'https://example.com',
          status: 'connected',
        },
      ],
      pagination: { page: 1, limit: 20, total: 1, total_pages: 1 },
    };

    (apiClient.get as jest.Mock).mockResolvedValue(mockSites);

    const { result } = renderHook(() => useSites(), { wrapper: createWrapper() });

    await waitFor(() => {
      expect(result.current.isSuccess).toBe(true);
    });

    expect(result.current.data).toEqual(mockSites);
  });

  it('fetches single site', async () => {
    const mockSite = {
      id: '1',
      domain: 'example.com',
      url: 'https://example.com',
      status: 'connected',
    };

    (apiClient.get as jest.Mock).mockResolvedValue(mockSite);

    const { result } = renderHook(() => useSite('1'), { wrapper: createWrapper() });

    await waitFor(() => {
      expect(result.current.isSuccess).toBe(true);
    });

    expect(result.current.data).toEqual(mockSite);
  });
});

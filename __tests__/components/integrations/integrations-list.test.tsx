import { render, screen, waitFor } from '@testing-library/react';
import { IntegrationsList } from '@/components/integrations/integrations-list';
import { apiClient } from '@/lib/api';

jest.mock('@/lib/api');
const mockApiClient = apiClient as jest.Mocked<typeof apiClient>;

describe('IntegrationsList', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    mockApiClient.get.mockResolvedValue({
      data: [
        {
          id: 'google_search_console',
          name: 'Google Search Console',
          description: 'Connect your GSC account',
          type: 'oauth',
          category: 'analytics',
          connected: false,
        },
      ],
    });
  });

  it('renders integrations list', async () => {
    render(<IntegrationsList />);
    
    await waitFor(() => {
      expect(screen.getByText('Google Search Console')).toBeInTheDocument();
    });
  });

  it('shows loading state', () => {
    mockApiClient.get.mockImplementation(() => new Promise(() => {})); // Never resolves
    
    render(<IntegrationsList />);
    expect(screen.getByText('Loading integrations...')).toBeInTheDocument();
  });

  it('displays tabs for filtering', async () => {
    render(<IntegrationsList />);
    
    await waitFor(() => {
      expect(screen.getByText('All')).toBeInTheDocument();
      expect(screen.getByText('Connected')).toBeInTheDocument();
      expect(screen.getByText('Available')).toBeInTheDocument();
    });
  });
});

import { render, screen } from '@testing-library/react';
import { Header } from '@/components/dashboard/header';
import { useAuth } from '@/lib/hooks/use-auth';

jest.mock('@/lib/hooks/use-auth');
jest.mock('next/navigation', () => ({
  useRouter: () => ({ push: jest.fn() }),
}));

const mockUseAuth = useAuth as jest.MockedFunction<typeof useAuth>;

describe('Header', () => {
  beforeEach(() => {
    mockUseAuth.mockReturnValue({
      user: {
        id: '1',
        email: 'test@example.com',
        name: 'Test User',
        email_verified: true,
        mfa_enabled: false,
        tenant_id: '1',
        created_at: '2026-01-11T10:00:00Z',
      },
      loading: false,
      error: null,
      login: jest.fn(),
      signup: jest.fn(),
      logout: jest.fn(),
      refreshUser: jest.fn(),
    });
  });

  it('renders user name', () => {
    render(<Header />);
    expect(screen.getByText('Test User')).toBeInTheDocument();
  });

  it('renders notifications button', () => {
    render(<Header />);
    const bellButton = screen.getByRole('button', { name: /notifications/i });
    expect(bellButton).toBeInTheDocument();
  });

  it('renders user menu dropdown', () => {
    render(<Header />);
    const userButton = screen.getByText('Test User');
    expect(userButton).toBeInTheDocument();
  });

  it('shows user initial in avatar', () => {
    render(<Header />);
    expect(screen.getByText('T')).toBeInTheDocument();
  });
});

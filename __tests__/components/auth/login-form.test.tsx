import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { LoginForm } from '@/components/auth/login-form';
import { useAuth } from '@/lib/hooks/use-auth';

// Mock useAuth hook
jest.mock('@/lib/hooks/use-auth');
const mockUseAuth = useAuth as jest.MockedFunction<typeof useAuth>;

describe('LoginForm', () => {
  const mockLogin = jest.fn();
  const mockRouter = { push: jest.fn() };

  beforeEach(() => {
    jest.clearAllMocks();
    mockUseAuth.mockReturnValue({
      user: null,
      loading: false,
      error: null,
      login: mockLogin,
      signup: jest.fn(),
      logout: jest.fn(),
      refreshUser: jest.fn(),
    });

    // Mock next/navigation
    jest.mock('next/navigation', () => ({
      useRouter: () => mockRouter,
    }));
  });

  it('renders login form', () => {
    render(<LoginForm />);
    expect(screen.getByText('Sign in to WestWP')).toBeInTheDocument();
    expect(screen.getByLabelText('Email')).toBeInTheDocument();
    expect(screen.getByLabelText('Password')).toBeInTheDocument();
  });

  it('shows validation errors for invalid input', async () => {
    const user = userEvent.setup();
    render(<LoginForm />);

    const emailInput = screen.getByLabelText('Email');
    const submitButton = screen.getByRole('button', { name: /sign in/i });

    await user.type(emailInput, 'invalid-email');
    await user.click(submitButton);

    await waitFor(() => {
      expect(screen.getByText(/invalid email address/i)).toBeInTheDocument();
    });
  });

  it('calls login function on valid submit', async () => {
    const user = userEvent.setup();
    mockLogin.mockResolvedValue(undefined);

    render(<LoginForm />);

    await user.type(screen.getByLabelText('Email'), 'test@example.com');
    await user.type(screen.getByLabelText('Password'), 'password123');
    await user.click(screen.getByRole('button', { name: /sign in/i }));

    await waitFor(() => {
      expect(mockLogin).toHaveBeenCalledWith('test@example.com', 'password123');
    });
  });

  it('displays error message from useAuth', () => {
    mockUseAuth.mockReturnValue({
      user: null,
      loading: false,
      error: 'Invalid credentials',
      login: mockLogin,
      signup: jest.fn(),
      logout: jest.fn(),
      refreshUser: jest.fn(),
    });

    render(<LoginForm />);
    expect(screen.getByText('Invalid credentials')).toBeInTheDocument();
  });

  it('shows loading state during login', () => {
    mockUseAuth.mockReturnValue({
      user: null,
      loading: true,
      error: null,
      login: mockLogin,
      signup: jest.fn(),
      logout: jest.fn(),
      refreshUser: jest.fn(),
    });

    render(<LoginForm />);
    expect(screen.getByText('Signing in...')).toBeInTheDocument();
  });
});

import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { DomainSettingsForm } from '@/components/settings/domain-settings-form';
import { useTenant, useUpdateTenant } from '@/lib/hooks/use-tenant';

jest.mock('@/lib/hooks/use-tenant', () => ({
  useTenant: jest.fn(),
  useUpdateTenant: jest.fn(),
}));

describe('DomainSettingsForm', () => {
  const mockMutateAsync = jest.fn();
  const mockUseTenant = useTenant as jest.MockedFunction<typeof useTenant>;
  const mockUseUpdateTenant = useUpdateTenant as jest.MockedFunction<typeof useUpdateTenant>;

  beforeEach(() => {
    jest.clearAllMocks();
    mockUseTenant.mockReturnValue({
      data: {
        id: '1',
        name: 'Test Company',
        subscription_plan: 'pro',
        subscription_status: 'active',
        created_at: new Date().toISOString(),
      },
      isLoading: false,
    } as any);
    mockUseUpdateTenant.mockReturnValue({
      mutateAsync: mockMutateAsync,
      isPending: false,
    } as any);
  });

  it('renders domain settings form', () => {
    render(<DomainSettingsForm />);
    
    expect(screen.getByLabelText(/company name/i)).toBeInTheDocument();
  });

  it('submits form with updated name', async () => {
    mockMutateAsync.mockResolvedValue({});
    
    render(<DomainSettingsForm />);
    
    const input = screen.getByLabelText(/company name/i);
    fireEvent.change(input, { target: { value: 'New Company Name' } });
    
    const saveButton = screen.getByText(/save/i);
    fireEvent.click(saveButton);

    await waitFor(() => {
      expect(mockMutateAsync).toHaveBeenCalledWith({
        name: 'New Company Name',
      });
    });
  });
});

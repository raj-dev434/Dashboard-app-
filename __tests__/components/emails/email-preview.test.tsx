import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { EmailPreview } from '@/components/emails/email-preview';
import { usePreviewEmail, useSendTestEmail } from '@/lib/hooks/use-email-preview';

jest.mock('@/lib/hooks/use-email-preview', () => ({
  usePreviewEmail: jest.fn(),
  useSendTestEmail: jest.fn(),
}));

describe('EmailPreview', () => {
  const mockPreviewEmail = jest.fn();
  const mockSendTestEmail = jest.fn();

  beforeEach(() => {
    jest.clearAllMocks();
    (usePreviewEmail as jest.Mock).mockReturnValue({
      mutateAsync: mockPreviewEmail,
      isPending: false,
    });
    (useSendTestEmail as jest.Mock).mockReturnValue({
      mutateAsync: mockSendTestEmail,
      isPending: false,
    });
  });

  it('renders email preview component', () => {
    render(<EmailPreview reportId="test-id" />);
    
    expect(screen.getByText(/email preview/i)).toBeInTheDocument();
  });

  it('renders email input and buttons', () => {
    render(<EmailPreview reportId="test-id" />);
    
    expect(screen.getByPlaceholderText(/enter email/i)).toBeInTheDocument();
    expect(screen.getByText(/preview/i)).toBeInTheDocument();
    expect(screen.getByText(/send test/i)).toBeInTheDocument();
  });
});

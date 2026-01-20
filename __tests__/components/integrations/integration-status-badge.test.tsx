import { render, screen } from '@testing-library/react';
import { IntegrationStatusBadge } from '@/components/integrations/integration-status-badge';

describe('IntegrationStatusBadge', () => {
  it('renders connected status', () => {
    render(<IntegrationStatusBadge status="connected" />);
    expect(screen.getByText('Connected')).toBeInTheDocument();
  });

  it('renders error status', () => {
    render(<IntegrationStatusBadge status="error" />);
    expect(screen.getByText('Error')).toBeInTheDocument();
  });

  it('renders disconnected status', () => {
    render(<IntegrationStatusBadge status="disconnected" />);
    expect(screen.getByText('Disconnected')).toBeInTheDocument();
  });
});

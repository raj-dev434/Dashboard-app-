import { render, screen } from '@testing-library/react';
import { SiteStatusBadge } from '@/components/sites/site-status-badge';

describe('SiteStatusBadge', () => {
  it('renders connected status', () => {
    render(<SiteStatusBadge status="connected" />);
    expect(screen.getByText('Connected')).toBeInTheDocument();
  });

  it('renders disconnected status', () => {
    render(<SiteStatusBadge status="disconnected" />);
    expect(screen.getByText('Disconnected')).toBeInTheDocument();
  });

  it('renders error status', () => {
    render(<SiteStatusBadge status="error" />);
    expect(screen.getByText('Error')).toBeInTheDocument();
  });

  it('renders pending status', () => {
    render(<SiteStatusBadge status="pending" />);
    expect(screen.getByText('Pending')).toBeInTheDocument();
  });
});

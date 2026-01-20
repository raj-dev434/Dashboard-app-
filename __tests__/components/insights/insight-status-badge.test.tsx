import { render, screen } from '@testing-library/react';
import { InsightStatusBadge } from '@/components/insights/insight-status-badge';

describe('InsightStatusBadge', () => {
  it('renders pending status badge', () => {
    render(<InsightStatusBadge status="pending" />);
    expect(screen.getByText('Pending')).toBeInTheDocument();
  });

  it('renders approved status badge', () => {
    render(<InsightStatusBadge status="approved" />);
    expect(screen.getByText('Approved')).toBeInTheDocument();
  });

  it('renders rejected status badge', () => {
    render(<InsightStatusBadge status="rejected" />);
    expect(screen.getByText('Rejected')).toBeInTheDocument();
  });

  it('renders executed status badge', () => {
    render(<InsightStatusBadge status="executed" />);
    expect(screen.getByText('Executed')).toBeInTheDocument();
  });
});

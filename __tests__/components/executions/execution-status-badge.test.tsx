import { render, screen } from '@testing-library/react';
import { ExecutionStatusBadge } from '@/components/executions/execution-status-badge';

describe('ExecutionStatusBadge', () => {
  it('renders pending status', () => {
    render(<ExecutionStatusBadge status="pending" />);
    expect(screen.getByText('Pending')).toBeInTheDocument();
  });

  it('renders in_progress status with spinner', () => {
    render(<ExecutionStatusBadge status="in_progress" />);
    expect(screen.getByText('In Progress')).toBeInTheDocument();
  });

  it('renders completed status', () => {
    render(<ExecutionStatusBadge status="completed" />);
    expect(screen.getByText('Completed')).toBeInTheDocument();
  });

  it('renders failed status', () => {
    render(<ExecutionStatusBadge status="failed" />);
    expect(screen.getByText('Failed')).toBeInTheDocument();
  });
});

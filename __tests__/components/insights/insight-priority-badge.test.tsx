import { render, screen } from '@testing-library/react';
import { InsightPriorityBadge } from '@/components/insights/insight-priority-badge';

describe('InsightPriorityBadge', () => {
  it('renders high priority badge', () => {
    render(<InsightPriorityBadge priority="high" />);
    expect(screen.getByText('High')).toBeInTheDocument();
  });

  it('renders medium priority badge', () => {
    render(<InsightPriorityBadge priority="medium" />);
    expect(screen.getByText('Medium')).toBeInTheDocument();
  });

  it('renders low priority badge', () => {
    render(<InsightPriorityBadge priority="low" />);
    expect(screen.getByText('Low')).toBeInTheDocument();
  });
});

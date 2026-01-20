import { render, screen } from '@testing-library/react';
import { ReportTrendChart } from '@/components/reports/report-trend-chart';

describe('ReportTrendChart', () => {
  const mockMetrics = {
    traffic: {
      current: 15000,
      previous: 14000,
      change_percent: 7.1,
    },
    clicks: {
      current: 8000,
      previous: 7500,
      change_percent: 6.7,
    },
    rankings: {
      current: 45,
      previous: 52,
      change: 7,
    },
  };

  it('renders chart with metrics', () => {
    render(<ReportTrendChart metrics={mockMetrics} />);
    // Chart should render (Recharts components)
    expect(document.querySelector('.recharts-wrapper')).toBeInTheDocument();
  });

  it('shows no data message when no metrics', () => {
    render(<ReportTrendChart metrics={{} as any} />);
    expect(screen.getByText(/no trend data available/i)).toBeInTheDocument();
  });
});

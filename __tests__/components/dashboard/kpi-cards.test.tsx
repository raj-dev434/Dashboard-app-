import { render, screen } from '@testing-library/react';
import { KPICards } from '@/components/dashboard/kpi-cards';
import type { DashboardOverview } from '@/lib/api/types';

const mockKPIs: DashboardOverview['kpis'] = {
  total_sites: 5,
  active_sites: 4,
  total_posts: 120,
  pending_insights: 8,
  executions_pending: 3,
};

describe('KPICards', () => {
  it('renders KPI cards with data', () => {
    render(<KPICards kpis={mockKPIs} />);
    
    expect(screen.getByText('5')).toBeInTheDocument();
    expect(screen.getByText('120')).toBeInTheDocument();
    expect(screen.getByText('8')).toBeInTheDocument();
    expect(screen.getByText('3')).toBeInTheDocument();
  });

  it('shows loading state', () => {
    render(<KPICards kpis={mockKPIs} loading={true} />);
    
    // Check for loading skeletons
    const cards = screen.getAllByText(/Total Sites|Total Posts|Pending Insights|Executions/);
    expect(cards.length).toBeGreaterThan(0);
  });

  it('displays correct KPI values', () => {
    render(<KPICards kpis={mockKPIs} />);
    
    expect(screen.getByText(mockKPIs.total_sites.toString())).toBeInTheDocument();
    expect(screen.getByText(mockKPIs.total_posts.toString())).toBeInTheDocument();
    expect(screen.getByText(mockKPIs.pending_insights.toString())).toBeInTheDocument();
    expect(screen.getByText(mockKPIs.executions_pending.toString())).toBeInTheDocument();
  });
});

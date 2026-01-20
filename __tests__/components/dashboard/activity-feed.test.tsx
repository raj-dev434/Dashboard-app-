import { render, screen } from '@testing-library/react';
import { ActivityFeed } from '@/components/dashboard/activity-feed';
import type { Activity } from '@/lib/api/types';

const mockActivities: Activity[] = [
  {
    id: '1',
    type: 'post_published',
    message: 'Post "Test Post" published to example.com',
    timestamp: new Date().toISOString(),
  },
  {
    id: '2',
    type: 'insight_created',
    message: 'New insight: Content opportunity',
    timestamp: new Date(Date.now() - 3600000).toISOString(),
  },
];

describe('ActivityFeed', () => {
  it('renders activity feed with activities', () => {
    render(<ActivityFeed activities={mockActivities} />);
    
    expect(screen.getByText(mockActivities[0].message)).toBeInTheDocument();
    expect(screen.getByText(mockActivities[1].message)).toBeInTheDocument();
  });

  it('shows empty state when no activities', () => {
    render(<ActivityFeed activities={[]} />);
    
    expect(screen.getByText(/No recent activity/i)).toBeInTheDocument();
  });

  it('shows loading state', () => {
    render(<ActivityFeed activities={[]} loading={true} />);
    
    // Check for loading skeletons
    const skeletons = document.querySelectorAll('.animate-pulse');
    expect(skeletons.length).toBeGreaterThan(0);
  });
});

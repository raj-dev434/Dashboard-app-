'use client';

import { useTranslations } from 'next-intl';
import { useDashboard } from '@/lib/hooks/use-dashboard';
import { KPICards } from '@/components/dashboard/kpi-cards';
import { RecentReportsWidget } from '@/components/dashboard/recent-reports-widget';
import { QuickActions } from '@/components/dashboard/quick-actions';
import { ActivityFeed } from '@/components/dashboard/activity-feed';
import { TrafficChart } from '@/components/dashboard/traffic-chart';

export default function DashboardPage() {
  const t = useTranslations('dashboard');
  const { data, isLoading, error } = useDashboard();

  if (error) {
    return (
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">{t('title')}</h1>
          <p className="text-muted-foreground">{t('description')}</p>
        </div>
        <div className="rounded-lg border border-destructive bg-destructive/10 p-4">
          <p className="text-sm text-destructive">
            {t('error')}: Failed to load dashboard data. Please try again later.
          </p>
        </div>
      </div>
    );
  }

  // Mock traffic data for chart (in real app, this would come from API)
  const mockTrafficData = data?.activity_feed
    ? data.activity_feed.slice(0, 7).map((_, i) => ({
        date: new Date(Date.now() - (6 - i) * 24 * 60 * 60 * 1000).toISOString(),
        traffic: Math.floor(Math.random() * 5000) + 10000,
        clicks: Math.floor(Math.random() * 1000) + 5000,
      }))
    : [];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">{t('title')}</h1>
        <p className="text-muted-foreground">{t('description')}</p>
      </div>

      {/* KPI Cards */}
      <KPICards kpis={data?.kpis || {
        total_sites: 0,
        active_sites: 0,
        total_posts: 0,
        pending_insights: 0,
        executions_pending: 0,
      }} loading={isLoading} />

      {/* Charts and Main Content */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
        {/* Traffic Chart - Takes 4 columns on large screens */}
        <div className="lg:col-span-4">
          <TrafficChart data={mockTrafficData} loading={isLoading} />
        </div>

        {/* Quick Actions - Takes 3 columns on large screens */}
        <div className="lg:col-span-3">
          <QuickActions />
        </div>
      </div>

      {/* Recent Reports and Activity Feed */}
      <div className="grid gap-4 md:grid-cols-2">
        <RecentReportsWidget
          reports={data?.recent_reports || []}
          loading={isLoading}
        />
        <ActivityFeed
          activities={data?.activity_feed || []}
          loading={isLoading}
        />
      </div>
    </div>
  );
}

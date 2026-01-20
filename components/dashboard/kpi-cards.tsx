'use client';

import { useTranslations } from 'next-intl';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { TrendingUp, TrendingDown, Globe, FileText, Lightbulb, PlayCircle } from 'lucide-react';
import type { DashboardOverview } from '@/lib/api/types';

interface KPICardsProps {
  kpis: DashboardOverview['kpis'];
  loading?: boolean;
}

export function KPICards({ kpis, loading }: KPICardsProps) {
  const t = useTranslations('dashboard');

  if (loading) {
    return (
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {[1, 2, 3, 4].map((i) => (
          <Card key={i}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">
                <div className="h-4 w-24 animate-pulse rounded bg-muted" />
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="h-8 w-16 animate-pulse rounded bg-muted mb-2" />
              <div className="h-3 w-32 animate-pulse rounded bg-muted" />
            </CardContent>
          </Card>
        ))}
      </div>
    );
  }

  const cards = [
    {
      title: t('totalSites'),
      value: kpis.total_sites,
      subtitle: `${kpis.active_sites} ${t('activeSites')}`,
      icon: Globe,
      trend: kpis.active_sites > 0 ? 'up' : null,
    },
    {
      title: t('totalPosts'),
      value: kpis.total_posts,
      subtitle: 'Published content',
      icon: FileText,
      trend: null,
    },
    {
      title: t('pendingInsights'),
      value: kpis.pending_insights,
      subtitle: 'AI-generated insights',
      icon: Lightbulb,
      trend: kpis.pending_insights > 0 ? 'up' : null,
    },
    {
      title: t('executions'),
      value: kpis.executions_pending,
      subtitle: 'Pending executions',
      icon: PlayCircle,
      trend: kpis.executions_pending > 0 ? 'up' : null,
    },
  ];

  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
      {cards.map((card) => {
        const Icon = card.icon;
        return (
          <Card key={card.title}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">{card.title}</CardTitle>
              <Icon className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="flex items-center gap-2">
                <div className="text-2xl font-bold">{card.value.toLocaleString()}</div>
                {card.trend && (
                  <div className="flex items-center text-xs text-muted-foreground">
                    {card.trend === 'up' ? (
                      <TrendingUp className="h-3 w-3 text-green-600" />
                    ) : (
                      <TrendingDown className="h-3 w-3 text-red-600" />
                    )}
                  </div>
                )}
              </div>
              <p className="text-xs text-muted-foreground mt-1">{card.subtitle}</p>
            </CardContent>
          </Card>
        );
      })}
    </div>
  );
}

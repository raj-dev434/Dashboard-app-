'use client';

import { useTranslations } from 'next-intl';
import Link from 'next/link';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Lightbulb, ExternalLink } from 'lucide-react';
import { InsightPriorityBadge } from '@/components/insights/insight-priority-badge';

interface ReportInsightsSectionProps {
  insights: Array<{
    id: string;
    title: string;
    priority: 'high' | 'medium' | 'low';
    evidence?: any;
  }>;
}

export function ReportInsightsSection({ insights }: ReportInsightsSectionProps) {
  const t = useTranslations('reports.insights');

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Lightbulb className="h-5 w-5 text-yellow-600" />
          {t('title')}
        </CardTitle>
        <CardDescription>{t('description')}</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {insights.map((insight) => (
            <div
              key={insight.id}
              className="flex items-start justify-between rounded-lg border p-4 hover:bg-accent transition-colors"
            >
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-2">
                  <h4 className="font-medium">{insight.title}</h4>
                  <InsightPriorityBadge priority={insight.priority} />
                </div>
                {insight.evidence && (
                  <div className="text-sm text-muted-foreground">
                    {insight.evidence.keywords && insight.evidence.keywords.length > 0 && (
                      <div className="flex flex-wrap gap-1 mt-2">
                        {insight.evidence.keywords.slice(0, 3).map((keyword: string) => (
                          <Badge key={keyword} variant="outline" className="text-xs">
                            {keyword}
                          </Badge>
                        ))}
                      </div>
                    )}
                  </div>
                )}
              </div>
              <Button asChild variant="outline" size="sm">
                <Link href={`/dashboard/insights/${insight.id}`}>
                  {t('viewInsight')}
                  <ExternalLink className="h-3 w-3 ml-2" />
                </Link>
              </Button>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}

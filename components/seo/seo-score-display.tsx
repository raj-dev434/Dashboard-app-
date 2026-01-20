'use client';

import { useState, useEffect } from 'react';
import { useTranslations } from 'next-intl';
import { apiClient, API_ENDPOINTS } from '@/lib/api';
import type { SEOMetrics } from '@/lib/api/types';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';
import { Loader2, TrendingUp, TrendingDown, Minus } from 'lucide-react';

interface SEOScoreDisplayProps {
  siteId?: string;
}

export function SEOScoreDisplay({ siteId }: SEOScoreDisplayProps) {
  const t = useTranslations('seo.score');
  const [metrics, setMetrics] = useState<SEOMetrics | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadMetrics();
  }, [siteId]);

  const loadMetrics = async () => {
    setLoading(true);
    try {
      const data = await apiClient.get<SEOMetrics>(API_ENDPOINTS.SEO.SCORE(siteId));
      setMetrics(data);
    } catch (err) {
      console.error('Failed to load SEO metrics:', err);
      setMetrics(null);
    } finally {
      setLoading(false);
    }
  };

  const getScoreColor = (score: number) => {
    if (score >= 80) return 'text-green-600';
    if (score >= 60) return 'text-yellow-600';
    return 'text-red-600';
  };

  const getScoreBadgeVariant = (score: number) => {
    if (score >= 80) return 'default';
    if (score >= 60) return 'secondary';
    return 'destructive';
  };

  if (loading) {
    return (
      <Card>
        <CardContent className="py-8">
          <div className="flex items-center justify-center">
            <Loader2 className="h-6 w-6 animate-spin text-primary" />
          </div>
        </CardContent>
      </Card>
    );
  }

  if (!metrics) {
    return (
      <Card>
        <CardContent className="py-8 text-center">
          <p className="text-muted-foreground">{t('noData')}</p>
        </CardContent>
      </Card>
    );
  }

  const scoreComponents = [
    {
      key: 'overall_score',
      label: t('overall'),
      value: metrics.overall_score,
      description: t('overallDescription'),
    },
    {
      key: 'technical_score',
      label: t('technical'),
      value: metrics.technical_score,
      description: t('technicalDescription'),
    },
    {
      key: 'content_score',
      label: t('content'),
      value: metrics.content_score,
      description: t('contentDescription'),
    },
    {
      key: 'authority_score',
      label: t('authority'),
      value: metrics.authority_score,
      description: t('authorityDescription'),
    },
  ];

  return (
    <Card>
      <CardHeader>
        <CardTitle>{t('title')}</CardTitle>
        <CardDescription>{t('description')}</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-6">
          {/* Overall Score */}
          <div className="text-center">
            <div className={`text-5xl font-bold mb-2 ${getScoreColor(metrics.overall_score)}`}>
              {metrics.overall_score}
            </div>
            <Badge variant={getScoreBadgeVariant(metrics.overall_score)} className="text-lg">
              {t('overall')}
            </Badge>
            <p className="text-sm text-muted-foreground mt-2">{t('overallDescription')}</p>
          </div>

          {/* Score Breakdown */}
          <div className="space-y-4">
            {scoreComponents.slice(1).map((component) => (
              <div key={component.key} className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium">{component.label}</span>
                  <span className={`text-sm font-semibold ${getScoreColor(component.value)}`}>
                    {component.value}
                  </span>
                </div>
                <Progress value={component.value} className="h-2" />
                <p className="text-xs text-muted-foreground">{component.description}</p>
              </div>
            ))}
          </div>

          {metrics.measured_at && (
            <div className="pt-4 border-t text-sm text-muted-foreground">
              {t('lastMeasured')}: {new Date(metrics.measured_at).toLocaleString()}
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}

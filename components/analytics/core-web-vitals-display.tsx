'use client';

import { useState, useEffect } from 'react';
import { useTranslations } from 'next-intl';
import { apiClient, API_ENDPOINTS } from '@/lib/api';
import type { CoreWebVitals } from '@/lib/api/types';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Loader2, TrendingUp, TrendingDown, Minus } from 'lucide-react';

interface CoreWebVitalsDisplayProps {
  siteId?: string;
}

export function CoreWebVitalsDisplay({ siteId }: CoreWebVitalsDisplayProps) {
  const t = useTranslations('analytics.coreWebVitals');
  const [vitals, setVitals] = useState<CoreWebVitals | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadVitals();
  }, [siteId]);

  const loadVitals = async () => {
    setLoading(true);
    try {
      const data = await apiClient.get<CoreWebVitals>(
        API_ENDPOINTS.ANALYTICS.CORE_WEB_VITALS(siteId)
      );
      setVitals(data);
    } catch (err) {
      console.error('Failed to load Core Web Vitals:', err);
      setVitals(null);
    } finally {
      setLoading(false);
    }
  };

  const getVitalStatus = (metric: string, value: number): 'good' | 'needs-improvement' | 'poor' => {
    const thresholds: Record<string, { good: number; poor: number }> = {
      lcp: { good: 2500, poor: 4000 },
      fid: { good: 100, poor: 300 },
      cls: { good: 0.1, poor: 0.25 },
      inp: { good: 200, poor: 500 },
    };

    const threshold = thresholds[metric];
    if (!threshold) return 'good';

    if (value <= threshold.good) return 'good';
    if (value <= threshold.poor) return 'needs-improvement';
    return 'poor';
  };

  const getVitalColor = (status: 'good' | 'needs-improvement' | 'poor') => {
    switch (status) {
      case 'good':
        return 'text-green-600';
      case 'needs-improvement':
        return 'text-yellow-600';
      case 'poor':
        return 'text-red-600';
    }
  };

  const getVitalBadgeVariant = (status: 'good' | 'needs-improvement' | 'poor') => {
    switch (status) {
      case 'good':
        return 'default';
      case 'needs-improvement':
        return 'secondary';
      case 'poor':
        return 'destructive';
    }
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

  if (!vitals) {
    return (
      <Card>
        <CardContent className="py-8 text-center">
          <p className="text-muted-foreground">{t('noData')}</p>
        </CardContent>
      </Card>
    );
  }

  const metrics = [
    {
      key: 'lcp',
      label: t('lcp'),
      value: vitals.lcp,
      unit: 'ms',
      description: t('lcpDescription'),
    },
    {
      key: 'fid',
      label: t('fid'),
      value: vitals.fid,
      unit: 'ms',
      description: t('fidDescription'),
    },
    {
      key: 'cls',
      label: t('cls'),
      value: vitals.cls,
      unit: '',
      description: t('clsDescription'),
    },
    {
      key: 'inp',
      label: t('inp'),
      value: vitals.inp,
      unit: 'ms',
      description: t('inpDescription'),
    },
  ];

  return (
    <Card>
      <CardHeader>
        <CardTitle>{t('title')}</CardTitle>
        <CardDescription>{t('description')}</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {metrics.map((metric) => {
            const status = getVitalStatus(metric.key, metric.value);
            return (
              <div key={metric.key} className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium">{metric.label}</span>
                  <Badge variant={getVitalBadgeVariant(status)}>
                    {t(`status.${status}`)}
                  </Badge>
                </div>
                <div className={`text-2xl font-bold ${getVitalColor(status)}`}>
                  {metric.value.toFixed(metric.key === 'cls' ? 3 : 0)}
                  {metric.unit && <span className="text-sm ml-1">{metric.unit}</span>}
                </div>
                <p className="text-xs text-muted-foreground">{metric.description}</p>
              </div>
            );
          })}
        </div>
        {vitals.device_type && (
          <div className="mt-4 pt-4 border-t">
            <p className="text-sm text-muted-foreground">
              {t('deviceType')}: <span className="font-medium">{t(`device.${vitals.device_type}`)}</span>
            </p>
          </div>
        )}
      </CardContent>
    </Card>
  );
}

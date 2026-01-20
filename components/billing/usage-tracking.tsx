'use client';

import { useState, useEffect } from 'react';
import { useTranslations } from 'next-intl';
import { apiClient, API_ENDPOINTS } from '@/lib/api';
import type { BillingUsage } from '@/lib/api/types';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Loader2 } from 'lucide-react';

export function UsageTracking() {
  const t = useTranslations('billing.usage');
  const [usage, setUsage] = useState<BillingUsage | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadUsage();
  }, []);

  const loadUsage = async () => {
    setLoading(true);
    try {
      const data = await apiClient.get<BillingUsage>(API_ENDPOINTS.BILLING.USAGE);
      setUsage(data);
    } catch (err) {
      console.error('Failed to load usage:', err);
      setUsage(null);
    } finally {
      setLoading(false);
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

  if (!usage) {
    return (
      <Card>
        <CardContent className="py-8 text-center">
          <p className="text-muted-foreground">{t('noData')}</p>
        </CardContent>
      </Card>
    );
  }

  const usageItems = [
    {
      key: 'sites',
      label: t('sites'),
      used: usage.sites.used,
      limit: usage.sites.limit,
    },
    {
      key: 'ai_credits',
      label: t('aiCredits'),
      used: usage.ai_credits.used,
      limit: usage.ai_credits.limit,
    },
    {
      key: 'integrations',
      label: t('integrations'),
      used: usage.integrations.used,
      limit: usage.integrations.limit,
    },
    {
      key: 'storage',
      label: t('storage'),
      used: usage.storage_gb.used,
      limit: usage.storage_gb.limit,
      unit: 'GB',
    },
    {
      key: 'api_calls',
      label: t('apiCalls'),
      used: usage.api_calls.used,
      limit: usage.api_calls.limit,
      resetDate: usage.api_calls.reset_date,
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
          {usageItems.map((item) => {
            const percentage = item.limit === -1 ? 0 : Math.min((item.used / item.limit) * 100, 100);
            const isUnlimited = item.limit === -1;

            return (
              <div key={item.key} className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium">{item.label}</span>
                  <span className="text-sm text-muted-foreground">
                    {item.used.toLocaleString()}
                    {item.unit && ` ${item.unit}`}
                    {!isUnlimited && ` / ${item.limit.toLocaleString()}${item.unit ? ` ${item.unit}` : ''}`}
                    {isUnlimited && ` / ${t('unlimited')}`}
                  </span>
                </div>
                {!isUnlimited && (
                  <Progress value={percentage} className="h-2" />
                )}
                {item.resetDate && (
                  <p className="text-xs text-muted-foreground">
                    {t('resetsOn')}: {new Date(item.resetDate).toLocaleDateString()}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </CardContent>
    </Card>
  );
}

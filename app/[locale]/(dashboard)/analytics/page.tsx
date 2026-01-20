'use client';

import { useState } from 'react';
import { useTranslations } from 'next-intl';
import { CoreWebVitalsDisplay } from '@/components/analytics/core-web-vitals-display';
import { PerformanceChart } from '@/components/analytics/performance-chart';
import { TrafficChart } from '@/components/analytics/traffic-chart';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Activity, TrendingUp, BarChart3 } from 'lucide-react';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { useSites } from '@/lib/hooks/use-sites';

export default function AnalyticsPage() {
  const t = useTranslations('analytics');
  const { data: sitesData } = useSites();
  const [selectedSiteId, setSelectedSiteId] = useState<string | undefined>(undefined);

  const sites = sitesData?.data || [];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight flex items-center gap-2">
            <Activity className="h-6 w-6" />
            {t('title')}
          </h1>
          <p className="text-muted-foreground mt-1">{t('description')}</p>
        </div>
        {sites.length > 0 && (
          <Select value={selectedSiteId || 'all'} onValueChange={(value) => setSelectedSiteId(value === 'all' ? undefined : value)}>
            <SelectTrigger className="w-[200px]">
              <SelectValue placeholder={t('selectSite')} />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">{t('allSites')}</SelectItem>
              {sites.map((site) => (
                <SelectItem key={site.id} value={site.id}>
                  {site.domain}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        )}
      </div>

      <Tabs defaultValue="overview" className="space-y-6">
        <TabsList>
          <TabsTrigger value="overview" className="flex items-center gap-2">
            <BarChart3 className="h-4 w-4" />
            {t('tabs.overview')}
          </TabsTrigger>
          <TabsTrigger value="performance" className="flex items-center gap-2">
            <TrendingUp className="h-4 w-4" />
            {t('tabs.performance')}
          </TabsTrigger>
          <TabsTrigger value="traffic" className="flex items-center gap-2">
            <Activity className="h-4 w-4" />
            {t('tabs.traffic')}
          </TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-6">
          <CoreWebVitalsDisplay siteId={selectedSiteId} />
          <div className="grid gap-4 md:grid-cols-2">
            <PerformanceChart siteId={selectedSiteId} />
            <TrafficChart siteId={selectedSiteId} />
          </div>
        </TabsContent>

        <TabsContent value="performance" className="space-y-6">
          <CoreWebVitalsDisplay siteId={selectedSiteId} />
          <PerformanceChart siteId={selectedSiteId} />
        </TabsContent>

        <TabsContent value="traffic" className="space-y-6">
          <TrafficChart siteId={selectedSiteId} />
        </TabsContent>
      </Tabs>
    </div>
  );
}

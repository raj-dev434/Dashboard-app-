'use client';

import { useState } from 'react';
import { useTranslations } from 'next-intl';
import { SEOScoreDisplay } from '@/components/seo/seo-score-display';
import { KeywordTracking } from '@/components/seo/keyword-tracking';
import { SearchVisibilityChart } from '@/components/seo/search-visibility-chart';
import { TechnicalSEOIssues } from '@/components/seo/technical-seo-issues';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Search, TrendingUp, AlertCircle, BarChart3 } from 'lucide-react';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { useSites } from '@/lib/hooks/use-sites';

export default function SEOPage() {
  const t = useTranslations('seo');
  const { data: sitesData } = useSites();
  const [selectedSiteId, setSelectedSiteId] = useState<string | undefined>(undefined);

  const sites = sitesData?.data || [];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight flex items-center gap-2">
            <Search className="h-6 w-6" />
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
          <TabsTrigger value="keywords" className="flex items-center gap-2">
            <Search className="h-4 w-4" />
            {t('tabs.keywords')}
          </TabsTrigger>
          <TabsTrigger value="visibility" className="flex items-center gap-2">
            <TrendingUp className="h-4 w-4" />
            {t('tabs.visibility')}
          </TabsTrigger>
          <TabsTrigger value="technical" className="flex items-center gap-2">
            <AlertCircle className="h-4 w-4" />
            {t('tabs.technical')}
          </TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-6">
          <div className="grid gap-4 md:grid-cols-2">
            <SEOScoreDisplay siteId={selectedSiteId} />
            <SearchVisibilityChart siteId={selectedSiteId} />
          </div>
          <TechnicalSEOIssues siteId={selectedSiteId} />
        </TabsContent>

        <TabsContent value="keywords" className="space-y-6">
          <KeywordTracking siteId={selectedSiteId} />
        </TabsContent>

        <TabsContent value="visibility" className="space-y-6">
          <SearchVisibilityChart siteId={selectedSiteId} />
        </TabsContent>

        <TabsContent value="technical" className="space-y-6">
          <TechnicalSEOIssues siteId={selectedSiteId} />
        </TabsContent>
      </Tabs>
    </div>
  );
}

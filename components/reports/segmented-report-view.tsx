'use client';

import { useState } from 'react';
import { useTranslations } from 'next-intl';
import { useReports } from '@/lib/hooks/use-reports';
import { LanguageFilter } from './language-filter';
import { RegionSelector } from './region-selector';
import { ReportDetailView } from './report-detail-view';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Loader2 } from 'lucide-react';

interface SegmentedReportViewProps {
  siteId?: string;
}

export function SegmentedReportView({ siteId }: SegmentedReportViewProps) {
  const t = useTranslations('reports.segmented');
  const [selectedLanguage, setSelectedLanguage] = useState('all');
  const [selectedRegion, setSelectedRegion] = useState('all');
  const [selectedReportId, setSelectedReportId] = useState<string | null>(null);

  const { data: reportsData, isLoading } = useReports({
    siteId,
    page: 1,
    limit: 50,
  });

  // Filter reports by language and region
  const filteredReports = reportsData?.data?.filter((report) => {
    if (selectedLanguage !== 'all' && report.language !== selectedLanguage) {
      return false;
    }
    // Note: Region filtering would need to be added to the API
    return true;
  }) || [];

  // Group reports by language
  const reportsByLanguage = {
    all: filteredReports,
    en: filteredReports.filter((r) => r.language === 'en'),
    nl: filteredReports.filter((r) => r.language === 'nl'),
    fr: filteredReports.filter((r) => r.language === 'fr'),
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-8">
        <Loader2 className="h-6 w-6 animate-spin text-primary" />
      </div>
    );
  }

  if (selectedReportId) {
    return (
      <div className="space-y-4">
        <button
          onClick={() => setSelectedReportId(null)}
          className="text-sm text-muted-foreground hover:text-foreground"
        >
          ← {t('back')}
        </button>
        <ReportDetailView reportId={selectedReportId} />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold">{t('title')}</h2>
        <p className="text-muted-foreground">{t('description')}</p>
      </div>

      <div className="flex items-center gap-4">
        <LanguageFilter value={selectedLanguage} onChange={setSelectedLanguage} />
        <RegionSelector value={selectedRegion} onChange={setSelectedRegion} />
      </div>

      <Tabs defaultValue="all" className="space-y-4">
        <TabsList>
          <TabsTrigger value="all">{t('tabs.all')}</TabsTrigger>
          <TabsTrigger value="en">English</TabsTrigger>
          <TabsTrigger value="nl">Nederlands</TabsTrigger>
          <TabsTrigger value="fr">Français</TabsTrigger>
        </TabsList>

        {(['all', 'en', 'nl', 'fr'] as const).map((lang) => (
          <TabsContent key={lang} value={lang}>
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {reportsByLanguage[lang].length === 0 ? (
                <Card>
                  <CardContent className="flex flex-col items-center justify-center py-12">
                    <p className="text-muted-foreground">{t('noReports')}</p>
                  </CardContent>
                </Card>
              ) : (
                reportsByLanguage[lang].map((report) => (
                  <Card
                    key={report.id}
                    className="hover:shadow-md transition-shadow cursor-pointer"
                    onClick={() => setSelectedReportId(report.id)}
                  >
                    <CardHeader>
                      <CardTitle className="text-lg">{t('reportTitle', { type: report.type })}</CardTitle>
                      <CardDescription>
                        {report.site_domain} • {new Date(report.generated_at || report.created_at).toLocaleDateString()}
                      </CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-muted-foreground">
                          {report.language?.toUpperCase() || 'N/A'}
                        </span>
                        <span className="text-sm font-medium">
                          {t(`status.${report.status}`)}
                        </span>
                      </div>
                    </CardContent>
                  </Card>
                ))
              )}
            </div>
          </TabsContent>
        ))}
      </Tabs>
    </div>
  );
}

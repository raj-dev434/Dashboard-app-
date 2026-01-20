'use client';

import { useState } from 'react';
import { useTranslations } from 'next-intl';
import { useRouter } from 'next/navigation';
import { useReport, useExportReport } from '@/lib/hooks/use-reports';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  ArrowLeft,
  Download,
  FileText,
  TrendingUp,
  TrendingDown,
  Lightbulb,
  Loader2,
} from 'lucide-react';
import { ReportTrendChart } from './report-trend-chart';
import { ReportInsightsSection } from './report-insights-section';
import { EmailPreview } from '@/components/emails/email-preview';
import { formatDistanceToNow } from 'date-fns';

interface ReportDetailViewProps {
  reportId: string;
}

export function ReportDetailView({ reportId }: ReportDetailViewProps) {
  const t = useTranslations('reports');
  const router = useRouter();
  const [exportFormat, setExportFormat] = useState<'pdf' | 'markdown'>('pdf');
  const exportReport = useExportReport();

  const { data: report, isLoading, error } = useReport(reportId);

  const handleExport = async () => {
    try {
      const { blob, format } = await exportReport.mutateAsync({
        reportId,
        format: exportFormat,
      });

      // Create download link
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `report-${reportId}.${format === 'pdf' ? 'pdf' : 'md'}`;
      document.body.appendChild(a);
      a.click();
      window.URL.revokeObjectURL(url);
      document.body.removeChild(a);
    } catch (err) {
      alert(t('error.export'));
    }
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-12">
        <div className="text-center">
          <div className="mb-4 h-8 w-8 animate-spin rounded-full border-4 border-primary border-t-transparent mx-auto" />
          <p className="text-sm text-muted-foreground">{t('loading')}</p>
        </div>
      </div>
    );
  }

  if (error || !report) {
    return (
      <div className="space-y-4">
        <Button variant="outline" onClick={() => router.back()}>
          <ArrowLeft className="h-4 w-4 mr-2" />
          {t('back')}
        </Button>
        <Card>
          <CardContent className="py-12 text-center">
            <p className="text-destructive">{error ? t('error.loading') : t('notFound')}</p>
          </CardContent>
        </Card>
      </div>
    );
  }

  const getTypeLabel = (type: Report['type']) => {
    switch (type) {
      case 'weekly':
        return t('type.weekly');
      case 'monthly':
        return t('type.monthly');
      case 'custom':
        return t('type.custom');
      default:
        return type;
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Button variant="outline" size="icon" onClick={() => router.back()}>
            <ArrowLeft className="h-4 w-4" />
          </Button>
          <div>
            <div className="flex items-center gap-3">
              <h1 className="text-3xl font-bold tracking-tight">
                {getTypeLabel(report.type)} {t('report')}
              </h1>
              <Badge variant={report.status === 'completed' ? 'default' : 'secondary'}>
                {t(`status.${report.status}`)}
              </Badge>
            </div>
            <p className="text-muted-foreground mt-1">
              {report.site_domain && `${report.site_domain} • `}
              {new Date(report.date_range.start).toLocaleDateString()} -{' '}
              {new Date(report.date_range.end).toLocaleDateString()}
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <Select value={exportFormat} onValueChange={(v) => setExportFormat(v as 'pdf' | 'markdown')}>
            <SelectTrigger className="w-[140px]">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="pdf">PDF</SelectItem>
              <SelectItem value="markdown">Markdown</SelectItem>
            </SelectContent>
          </Select>
          <Button
            onClick={handleExport}
            disabled={exportReport.isPending || report.status !== 'completed'}
          >
            {exportReport.isPending ? (
              <>
                <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                {t('exporting')}
              </>
            ) : (
              <>
                <Download className="h-4 w-4 mr-2" />
                {t('export')}
              </>
            )}
          </Button>
        </div>
      </div>

      {/* Summary Metrics */}
      {report.summary && (
        <div className="grid gap-4 md:grid-cols-3">
          {report.summary.traffic_change !== undefined && (
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">{t('summary.traffic')}</CardTitle>
                {report.summary.traffic_change >= 0 ? (
                  <TrendingUp className="h-4 w-4 text-green-600" />
                ) : (
                  <TrendingDown className="h-4 w-4 text-red-600" />
                )}
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">
                  {report.summary.traffic_change >= 0 ? '+' : ''}
                  {report.summary.traffic_change.toFixed(1)}%
                </div>
                <p className="text-xs text-muted-foreground">{t('summary.trafficChange')}</p>
              </CardContent>
            </Card>
          )}
          {report.summary.rankings_change !== undefined && (
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">{t('summary.rankings')}</CardTitle>
                {report.summary.rankings_change >= 0 ? (
                  <TrendingUp className="h-4 w-4 text-green-600" />
                ) : (
                  <TrendingDown className="h-4 w-4 text-red-600" />
                )}
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">
                  {report.summary.rankings_change >= 0 ? '+' : ''}
                  {report.summary.rankings_change}
                </div>
                <p className="text-xs text-muted-foreground">{t('summary.rankingsChange')}</p>
              </CardContent>
            </Card>
          )}
          {report.summary.insights_count !== undefined && (
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">{t('summary.insights')}</CardTitle>
                <Lightbulb className="h-4 w-4 text-yellow-600" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{report.summary.insights_count}</div>
                <p className="text-xs text-muted-foreground">{t('summary.newInsights')}</p>
              </CardContent>
            </Card>
          )}
        </div>
      )}

      {/* Metrics Trends */}
      {report.metrics && (
        <Card>
          <CardHeader>
            <CardTitle>{t('trends.title')}</CardTitle>
            <CardDescription>{t('trends.description')}</CardDescription>
          </CardHeader>
          <CardContent>
            <ReportTrendChart metrics={report.metrics} />
          </CardContent>
        </Card>
      )}

      {/* Report Content Sections */}
      {report.content?.sections && report.content.sections.length > 0 && (
        <div className="space-y-6">
          {report.content.sections.map((section, index) => (
            <Card key={index}>
              <CardHeader>
                <CardTitle>{section.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <div
                  className="prose prose-sm max-w-none"
                  dangerouslySetInnerHTML={{ __html: section.content }}
                />
                {section.charts && section.charts.length > 0 && (
                  <div className="mt-4">
                    <ReportTrendChart metrics={section.charts as any} />
                  </div>
                )}
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      {/* AI Insights */}
      {report.content?.insights && report.content.insights.length > 0 && (
        <ReportInsightsSection insights={report.content.insights} />
      )}

      {/* Summary Text */}
      {report.content?.summary && (
        <Card>
          <CardHeader>
            <CardTitle>{t('summary.title')}</CardTitle>
          </CardHeader>
          <CardContent>
            <div
              className="prose prose-sm max-w-none"
              dangerouslySetInnerHTML={{ __html: report.content.summary }}
            />
          </CardContent>
        </Card>
      )}

      {/* Report Metadata */}
      <Card>
        <CardHeader>
          <CardTitle>{t('metadata.title')}</CardTitle>
        </CardHeader>
        <CardContent className="space-y-2 text-sm">
          <div className="flex justify-between">
            <span className="text-muted-foreground">{t('metadata.type')}</span>
            <span>{getTypeLabel(report.type)}</span>
          </div>
          {report.site_domain && (
            <div className="flex justify-between">
              <span className="text-muted-foreground">{t('metadata.site')}</span>
              <span>{report.site_domain}</span>
            </div>
          )}
          <div className="flex justify-between">
            <span className="text-muted-foreground">{t('metadata.dateRange')}</span>
            <span>
              {new Date(report.date_range.start).toLocaleDateString()} -{' '}
              {new Date(report.date_range.end).toLocaleDateString()}
            </span>
          </div>
          {report.generated_at && (
            <div className="flex justify-between">
              <span className="text-muted-foreground">{t('metadata.generatedAt')}</span>
              <span>{new Date(report.generated_at).toLocaleString()}</span>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Email Preview */}
      <EmailPreview reportId={reportId} template={report.type} />
    </div>
  );
}

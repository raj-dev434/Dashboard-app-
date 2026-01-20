'use client';

import { useTranslations } from 'next-intl';
import Link from 'next/link';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { FileText, ExternalLink, Calendar } from 'lucide-react';
import type { Report } from '@/lib/api/types';
import { formatDistanceToNow } from 'date-fns';

interface RecentReportsWidgetProps {
  reports: Report[];
  loading?: boolean;
}

export function RecentReportsWidget({ reports, loading }: RecentReportsWidgetProps) {
  const t = useTranslations('dashboard');

  if (loading) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>{t('recentReports')}</CardTitle>
          <CardDescription>{t('recentReportsDesc')}</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {[1, 2, 3].map((i) => (
              <div key={i} className="flex items-center justify-between">
                <div className="space-y-1">
                  <div className="h-4 w-32 animate-pulse rounded bg-muted" />
                  <div className="h-3 w-24 animate-pulse rounded bg-muted" />
                </div>
                <div className="h-6 w-16 animate-pulse rounded bg-muted" />
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    );
  }

  if (reports.length === 0) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>{t('recentReports')}</CardTitle>
          <CardDescription>{t('recentReportsDesc')}</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col items-center justify-center py-8 text-center">
            <FileText className="h-12 w-12 text-muted-foreground mb-4" />
            <p className="text-sm text-muted-foreground mb-4">{t('noReports')}</p>
            <Button asChild variant="outline">
              <Link href="/dashboard/reports">{t('viewAllReports')}</Link>
            </Button>
          </div>
        </CardContent>
      </Card>
    );
  }

  const getStatusBadge = (status: Report['status']) => {
    switch (status) {
      case 'completed':
        return <Badge variant="default" className="bg-green-600">{t('status.completed')}</Badge>;
      case 'generating':
        return <Badge variant="secondary">{t('status.generating')}</Badge>;
      case 'failed':
        return <Badge variant="destructive">{t('status.failed')}</Badge>;
      default:
        return <Badge variant="outline">{status}</Badge>;
    }
  };

  const getTypeLabel = (type: Report['type']) => {
    switch (type) {
      case 'weekly':
        return t('reportType.weekly');
      case 'monthly':
        return t('reportType.monthly');
      case 'custom':
        return t('reportType.custom');
      default:
        return type;
    }
  };

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <div>
          <CardTitle>{t('recentReports')}</CardTitle>
          <CardDescription>{t('recentReportsDesc')}</CardDescription>
        </div>
        <Button asChild variant="outline" size="sm">
          <Link href="/dashboard/reports">
            {t('viewAll')}
            <ExternalLink className="ml-2 h-3 w-3" />
          </Link>
        </Button>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {reports.slice(0, 5).map((report) => (
            <div
              key={report.id}
              className="flex items-start justify-between rounded-lg border p-3 hover:bg-accent transition-colors"
            >
              <div className="flex-1 space-y-1">
                <div className="flex items-center gap-2">
                  <FileText className="h-4 w-4 text-muted-foreground" />
                  <span className="text-sm font-medium">{getTypeLabel(report.type)}</span>
                  {report.site_domain && (
                    <span className="text-xs text-muted-foreground">• {report.site_domain}</span>
                  )}
                </div>
                {report.generated_at && (
                  <div className="flex items-center gap-1 text-xs text-muted-foreground">
                    <Calendar className="h-3 w-3" />
                    {formatDistanceToNow(new Date(report.generated_at), { addSuffix: true })}
                  </div>
                )}
              </div>
              <div className="flex items-center gap-2">
                {getStatusBadge(report.status)}
                <Button asChild variant="ghost" size="sm">
                  <Link href={`/dashboard/reports/${report.id}`}>
                    <ExternalLink className="h-4 w-4" />
                  </Link>
                </Button>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}

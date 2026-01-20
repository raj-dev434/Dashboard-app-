'use client';

import { useState, useEffect } from 'react';
import { useTranslations } from 'next-intl';
import { apiClient, API_ENDPOINTS } from '@/lib/api';
import type { TechnicalSEOIssue } from '@/lib/api/types';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { AlertCircle, AlertTriangle, Info } from 'lucide-react';
import { Loader2 } from 'lucide-react';

interface TechnicalSEOIssuesProps {
  siteId?: string;
}

export function TechnicalSEOIssues({ siteId }: TechnicalSEOIssuesProps) {
  const t = useTranslations('seo.technical');
  const [issues, setIssues] = useState<TechnicalSEOIssue[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadIssues();
  }, [siteId]);

  const loadIssues = async () => {
    setLoading(true);
    try {
      const data = await apiClient.get<TechnicalSEOIssue[] | { issues: TechnicalSEOIssue[] }>(
        API_ENDPOINTS.SEO.TECHNICAL_ISSUES(siteId)
      );
      const issuesList = Array.isArray(data) ? data : (data as { issues: TechnicalSEOIssue[] }).issues || [];
      setIssues(issuesList);
    } catch (err) {
      console.error('Failed to load technical SEO issues:', err);
      setIssues([]);
    } finally {
      setLoading(false);
    }
  };

  const typeIcons = {
    error: AlertCircle,
    warning: AlertTriangle,
    info: Info,
  };

  const severityColors = {
    critical: 'text-red-600',
    high: 'text-orange-600',
    medium: 'text-yellow-600',
    low: 'text-blue-600',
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

  return (
    <Card>
      <CardHeader>
        <CardTitle>{t('title')}</CardTitle>
        <CardDescription>{t('description')}</CardDescription>
      </CardHeader>
      <CardContent>
        {issues.length === 0 ? (
          <div className="py-8 text-center text-muted-foreground">
            {t('noIssues')}
          </div>
        ) : (
          <div className="space-y-4">
            {issues.map((issue) => {
              const Icon = typeIcons[issue.type] || AlertCircle;
              return (
                <div key={issue.id} className="rounded-lg border p-4">
                  <div className="flex items-start gap-3">
                    <Icon className={`h-5 w-5 mt-0.5 ${severityColors[issue.severity]}`} />
                    <div className="flex-1 space-y-2">
                      <div className="flex items-center justify-between">
                        <h4 className="font-medium">{issue.title}</h4>
                        <Badge
                          variant={
                            issue.severity === 'critical' || issue.severity === 'high'
                              ? 'destructive'
                              : issue.severity === 'medium'
                              ? 'default'
                              : 'secondary'
                          }
                        >
                          {t(`severity.${issue.severity}`)}
                        </Badge>
                      </div>
                      <p className="text-sm text-muted-foreground">{issue.description}</p>
                      <div className="flex items-center gap-2">
                        <Badge variant="outline">{t(`category.${issue.category}`)}</Badge>
                        {issue.affected_urls.length > 0 && (
                          <span className="text-xs text-muted-foreground">
                            {issue.affected_urls.length} {t('affectedUrls')}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </CardContent>
    </Card>
  );
}

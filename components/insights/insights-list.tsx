'use client';

import { useState } from 'react';
import { useTranslations } from 'next-intl';
import Link from 'next/link';
import { useInsights } from '@/lib/hooks/use-insights';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  Lightbulb,
  Search,
  AlertCircle,
  CheckCircle2,
  XCircle,
  Clock,
  ExternalLink,
} from 'lucide-react';
import { InsightPriorityBadge } from './insight-priority-badge';
import { InsightStatusBadge } from './insight-status-badge';
import { formatDistanceToNow } from 'date-fns';

export function InsightsList() {
  const t = useTranslations('insights');
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [priorityFilter, setPriorityFilter] = useState<string>('all');
  const [page, setPage] = useState(1);

  const { data, isLoading, error } = useInsights({
    status: statusFilter !== 'all' ? statusFilter as any : undefined,
    priority: priorityFilter !== 'all' ? priorityFilter as any : undefined,
    page,
  });

  const insights = data?.data || [];
  const pagination = data?.pagination;

  if (error) {
    return (
      <Card>
        <CardContent className="py-12 text-center">
          <AlertCircle className="h-12 w-12 text-destructive mx-auto mb-4" />
          <p className="text-destructive">{t('error.loading')}</p>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold tracking-tight">{t('title')}</h2>
          <p className="text-muted-foreground">{t('description')}</p>
        </div>
      </div>

      {/* Filters */}
      <div className="flex gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder={t('searchPlaceholder')}
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-9"
          />
        </div>
        <Select value={statusFilter} onValueChange={setStatusFilter}>
          <SelectTrigger className="w-[180px]">
            <SelectValue placeholder={t('filterByStatus')} />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">{t('status.all')}</SelectItem>
            <SelectItem value="pending">{t('status.pending')}</SelectItem>
            <SelectItem value="approved">{t('status.approved')}</SelectItem>
            <SelectItem value="rejected">{t('status.rejected')}</SelectItem>
            <SelectItem value="executed">{t('status.executed')}</SelectItem>
          </SelectContent>
        </Select>
        <Select value={priorityFilter} onValueChange={setPriorityFilter}>
          <SelectTrigger className="w-[180px]">
            <SelectValue placeholder={t('filterByPriority')} />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">{t('priority.all')}</SelectItem>
            <SelectItem value="high">{t('priority.high')}</SelectItem>
            <SelectItem value="medium">{t('priority.medium')}</SelectItem>
            <SelectItem value="low">{t('priority.low')}</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Insights List */}
      {isLoading ? (
        <div className="space-y-4">
          {[1, 2, 3, 4, 5].map((i) => (
            <Card key={i}>
              <CardHeader>
                <div className="h-5 w-64 animate-pulse rounded bg-muted mb-2" />
                <div className="h-4 w-48 animate-pulse rounded bg-muted" />
              </CardHeader>
              <CardContent>
                <div className="h-20 w-full animate-pulse rounded bg-muted" />
              </CardContent>
            </Card>
          ))}
        </div>
      ) : insights.length === 0 ? (
        <Card>
          <CardContent className="py-12 text-center">
            <Lightbulb className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
            <h3 className="text-lg font-semibold mb-2">{t('noInsights')}</h3>
            <p className="text-sm text-muted-foreground">{t('noInsightsDesc')}</p>
          </CardContent>
        </Card>
      ) : (
        <>
          <div className="space-y-4">
            {insights
              .filter((insight) => {
                if (!search) return true;
                const searchLower = search.toLowerCase();
                return (
                  insight.title.toLowerCase().includes(searchLower) ||
                  insight.description.toLowerCase().includes(searchLower) ||
                  insight.category.toLowerCase().includes(searchLower)
                );
              })
              .map((insight) => (
                <Card key={insight.id} className="hover:shadow-md transition-shadow">
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <CardTitle className="flex items-center gap-2 mb-2">
                          <Lightbulb className="h-5 w-5 text-yellow-600" />
                          <Link
                            href={`/dashboard/insights/${insight.id}`}
                            className="hover:underline"
                          >
                            {insight.title}
                          </Link>
                        </CardTitle>
                        <CardDescription className="line-clamp-2">
                          {insight.description}
                        </CardDescription>
                      </div>
                      <div className="flex flex-col items-end gap-2">
                        <InsightPriorityBadge priority={insight.priority} />
                        <InsightStatusBadge status={insight.status} />
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <div className="flex items-center gap-4 text-sm">
                      {insight.site_domain && (
                        <div>
                          <span className="text-muted-foreground">{t('site')}: </span>
                          <span className="font-medium">{insight.site_domain}</span>
                        </div>
                      )}
                      <div>
                        <span className="text-muted-foreground">{t('category')}: </span>
                        <span className="font-medium capitalize">{insight.category.replace('_', ' ')}</span>
                      </div>
                      <div className="flex items-center gap-1 text-xs text-muted-foreground">
                        <Clock className="h-3 w-3" />
                        {formatDistanceToNow(new Date(insight.created_at), { addSuffix: true })}
                      </div>
                    </div>
                    {insight.evidence && insight.evidence.keywords && insight.evidence.keywords.length > 0 && (
                      <div className="flex flex-wrap gap-2">
                        {insight.evidence.keywords.slice(0, 5).map((keyword) => (
                          <Badge key={keyword} variant="outline" className="text-xs">
                            {keyword}
                          </Badge>
                        ))}
                        {insight.evidence.keywords.length > 5 && (
                          <Badge variant="outline" className="text-xs">
                            +{insight.evidence.keywords.length - 5} more
                          </Badge>
                        )}
                      </div>
                    )}
                    {insight.suggested_actions && insight.suggested_actions.length > 0 && (
                      <div className="text-sm">
                        <span className="text-muted-foreground">{t('suggestedActions')}: </span>
                        <span className="font-medium">{insight.suggested_actions.length}</span>
                      </div>
                    )}
                    <div className="flex gap-2 pt-2">
                      <Button asChild variant="outline" size="sm" className="flex-1">
                        <Link href={`/dashboard/insights/${insight.id}`}>
                          {t('viewDetails')}
                        </Link>
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
          </div>

          {/* Pagination */}
          {pagination && pagination.total_pages > 1 && (
            <div className="flex items-center justify-between">
              <p className="text-sm text-muted-foreground">
                {t('showing')} {(pagination.page - 1) * pagination.limit + 1} -{' '}
                {Math.min(pagination.page * pagination.limit, pagination.total)} {t('of')}{' '}
                {pagination.total} {t('insights')}
              </p>
              <div className="flex gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setPage((p) => Math.max(1, p - 1))}
                  disabled={pagination.page === 1}
                >
                  {t('previous')}
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setPage((p) => Math.min(pagination.total_pages, p + 1))}
                  disabled={pagination.page === pagination.total_pages}
                >
                  {t('next')}
                </Button>
              </div>
            </div>
          )}
        </>
      )}
    </div>
  );
}

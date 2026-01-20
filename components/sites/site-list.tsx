'use client';

import { useState } from 'react';
import { useTranslations } from 'next-intl';
import Link from 'next/link';
import { useSites } from '@/lib/hooks/use-sites';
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
  Globe,
  Plus,
  Search,
  ExternalLink,
  AlertCircle,
  CheckCircle2,
  XCircle,
  Clock,
} from 'lucide-react';
import { SiteStatusBadge } from './site-status-badge';
import { formatDistanceToNow } from 'date-fns';

export function SiteList() {
  const t = useTranslations('sites');
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [page, setPage] = useState(1);

  const { data, isLoading, error } = useSites({
    status: statusFilter !== 'all' ? statusFilter : undefined,
    page,
  });

  const sites = data?.data || [];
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
        <Button asChild>
          <Link href="/dashboard/sites/new">
            <Plus className="h-4 w-4 mr-2" />
            {t('addSite')}
          </Link>
        </Button>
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
            <SelectItem value="connected">{t('status.connected')}</SelectItem>
            <SelectItem value="disconnected">{t('status.disconnected')}</SelectItem>
            <SelectItem value="error">{t('status.error')}</SelectItem>
            <SelectItem value="pending">{t('status.pending')}</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Sites Grid */}
      {isLoading ? (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <Card key={i}>
              <CardHeader>
                <div className="h-5 w-32 animate-pulse rounded bg-muted mb-2" />
                <div className="h-4 w-24 animate-pulse rounded bg-muted" />
              </CardHeader>
              <CardContent>
                <div className="h-20 w-full animate-pulse rounded bg-muted" />
              </CardContent>
            </Card>
          ))}
        </div>
      ) : sites.length === 0 ? (
        <Card>
          <CardContent className="py-12 text-center">
            <Globe className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
            <h3 className="text-lg font-semibold mb-2">{t('noSites')}</h3>
            <p className="text-sm text-muted-foreground mb-4">{t('noSitesDesc')}</p>
            <Button asChild>
              <Link href="/dashboard/sites/new">
                <Plus className="h-4 w-4 mr-2" />
                {t('addFirstSite')}
              </Link>
            </Button>
          </CardContent>
        </Card>
      ) : (
        <>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {sites
              .filter((site) => {
                if (!search) return true;
                const searchLower = search.toLowerCase();
                return (
                  site.domain.toLowerCase().includes(searchLower) ||
                  site.url.toLowerCase().includes(searchLower) ||
                  site.project_name?.toLowerCase().includes(searchLower)
                );
              })
              .map((site) => (
                <Card key={site.id} className="hover:shadow-md transition-shadow">
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <CardTitle className="flex items-center gap-2">
                          <Globe className="h-5 w-5 text-muted-foreground" />
                          <Link
                            href={`/dashboard/sites/${site.id}`}
                            className="hover:underline"
                          >
                            {site.domain}
                          </Link>
                        </CardTitle>
                        <CardDescription className="mt-1">
                          <a
                            href={site.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center gap-1 hover:underline"
                          >
                            {site.url}
                            <ExternalLink className="h-3 w-3" />
                          </a>
                        </CardDescription>
                      </div>
                      <SiteStatusBadge status={site.status} />
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    {site.project_name && (
                      <div className="text-sm">
                        <span className="text-muted-foreground">{t('project')}: </span>
                        <span className="font-medium">{site.project_name}</span>
                      </div>
                    )}
                    {site.health && (
                      <div className="text-sm">
                        <span className="text-muted-foreground">{t('healthScore')}: </span>
                        <span className="font-medium">{site.health.score}%</span>
                      </div>
                    )}
                    {site.last_sync_at && (
                      <div className="flex items-center gap-1 text-xs text-muted-foreground">
                        <Clock className="h-3 w-3" />
                        {t('lastSync')}:{' '}
                        {formatDistanceToNow(new Date(site.last_sync_at), { addSuffix: true })}
                      </div>
                    )}
                    <div className="flex gap-2 pt-2">
                      <Button asChild variant="outline" size="sm" className="flex-1">
                        <Link href={`/dashboard/sites/${site.id}`}>{t('viewDetails')}</Link>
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
                {pagination.total} {t('sites')}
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

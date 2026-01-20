'use client';

import { useParams, useRouter } from 'next/navigation';
import { useTranslations } from 'next-intl';
import { useSite, useTestConnection, useDeleteSite } from '@/lib/hooks/use-sites';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { SiteStatusBadge } from '@/components/sites/site-status-badge';
import { SiteHealthDisplay } from '@/components/sites/site-health-display';
import { SiteSettingsForm } from '@/components/sites/site-settings-form';
import { ArrowLeft, RefreshCw, Trash2, ExternalLink, Globe } from 'lucide-react';
import Link from 'next/link';

export default function SiteDetailPage() {
  const params = useParams();
  const router = useRouter();
  const t = useTranslations('sites');
  const siteId = params.id as string;

  const { data: site, isLoading, error } = useSite(siteId);
  const testConnection = useTestConnection();
  const deleteSite = useDeleteSite();

  const handleTestConnection = async () => {
    try {
      const result = await testConnection.mutateAsync(siteId);
      if (result.status === 'success') {
        alert(t('connectionTest.success'));
      } else {
        alert(t('connectionTest.failed'));
      }
    } catch (err) {
      alert(t('connectionTest.error'));
    }
  };

  const handleDelete = async () => {
    if (!confirm(t('deleteConfirm'))) {
      return;
    }

    try {
      await deleteSite.mutateAsync(siteId);
      router.push('/dashboard/sites');
    } catch (err) {
      alert(t('deleteError'));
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

  if (error || !site) {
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
              <h1 className="text-3xl font-bold tracking-tight">{site.domain}</h1>
              <SiteStatusBadge status={site.status} />
            </div>
            <p className="text-muted-foreground mt-1">
              <a
                href={site.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1 hover:underline"
              >
                {site.url}
                <ExternalLink className="h-3 w-3" />
              </a>
            </p>
          </div>
        </div>
        <div className="flex gap-2">
          <Button
            variant="outline"
            onClick={handleTestConnection}
            disabled={testConnection.isPending}
          >
            <RefreshCw className={`h-4 w-4 mr-2 ${testConnection.isPending ? 'animate-spin' : ''}`} />
            {t('testConnection')}
          </Button>
          <Button variant="destructive" onClick={handleDelete} disabled={deleteSite.isPending}>
            <Trash2 className="h-4 w-4 mr-2" />
            {t('disconnect')}
          </Button>
        </div>
      </div>

      {/* Main Content */}
      <div className="grid gap-6 md:grid-cols-2">
        {/* Health Display */}
        {site.health && (
          <div className="md:col-span-2">
            <SiteHealthDisplay health={site.health} />
          </div>
        )}

        {/* Site Information */}
        <Card>
          <CardHeader>
            <CardTitle>{t('details.title')}</CardTitle>
            <CardDescription>{t('details.description')}</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <p className="text-sm font-medium text-muted-foreground">{t('details.domain')}</p>
              <p className="text-sm">{site.domain}</p>
            </div>
            <div>
              <p className="text-sm font-medium text-muted-foreground">{t('details.url')}</p>
              <a
                href={site.url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-primary hover:underline flex items-center gap-1"
              >
                {site.url}
                <ExternalLink className="h-3 w-3" />
              </a>
            </div>
            {site.project_name && (
              <div>
                <p className="text-sm font-medium text-muted-foreground">{t('details.project')}</p>
                <p className="text-sm">{site.project_name}</p>
              </div>
            )}
            {site.connection_method && (
              <div>
                <p className="text-sm font-medium text-muted-foreground">
                  {t('details.connectionMethod')}
                </p>
                <p className="text-sm capitalize">{site.connection_method}</p>
              </div>
            )}
            <div>
              <p className="text-sm font-medium text-muted-foreground">{t('details.createdAt')}</p>
              <p className="text-sm">{new Date(site.created_at).toLocaleString()}</p>
            </div>
            {site.last_sync_at && (
              <div>
                <p className="text-sm font-medium text-muted-foreground">{t('details.lastSync')}</p>
                <p className="text-sm">{new Date(site.last_sync_at).toLocaleString()}</p>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Settings */}
        <Card>
          <CardHeader>
            <CardTitle>{t('settings.title')}</CardTitle>
            <CardDescription>{t('settings.description')}</CardDescription>
          </CardHeader>
          <CardContent>
            <SiteSettingsForm siteId={siteId} initialSettings={site.settings} />
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

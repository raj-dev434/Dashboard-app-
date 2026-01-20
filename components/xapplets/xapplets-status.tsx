'use client';

import { useState, useEffect } from 'react';
import { useTranslations } from 'next-intl';
import { apiClient, API_ENDPOINTS } from '@/lib/api';
import type { XappletsConnection } from '@/lib/api/types';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Loader2, CheckCircle2, XCircle, RefreshCw, ExternalLink } from 'lucide-react';
import Link from 'next/link';

export function XappletsStatus() {
  const t = useTranslations('xapplets.status');
  const [connection, setConnection] = useState<XappletsConnection | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadConnection();
  }, []);

  const loadConnection = async () => {
    setLoading(true);
    try {
      const data = await apiClient.get<XappletsConnection | { connection: XappletsConnection }>(
        API_ENDPOINTS.XAPPLETS.CONNECTION.GET
      );
      const conn = (typeof data === 'object' && 'connection' in data) ? data.connection : data as XappletsConnection;
      setConnection(conn);
    } catch (err) {
      console.error('Failed to load connection:', err);
      setConnection(null);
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

  if (!connection) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>{t('title')}</CardTitle>
          <CardDescription>{t('notConnected')}</CardDescription>
        </CardHeader>
        <CardContent>
          <Button asChild>
            <Link href="/dashboard/xapplets/connect">
              {t('connectNow')}
            </Link>
          </Button>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle>{connection.name}</CardTitle>
            <CardDescription>{connection.url}</CardDescription>
          </div>
          <Badge
            variant={
              connection.status === 'connected'
                ? 'default'
                : connection.status === 'error'
                ? 'destructive'
                : 'secondary'
            }
          >
            {t(`status.${connection.status}`)}
          </Badge>
        </div>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          <div className="flex items-center justify-between text-sm">
            <span className="text-muted-foreground">{t('lastSync')}</span>
            <span>
              {connection.last_sync_at
                ? new Date(connection.last_sync_at).toLocaleString()
                : t('never')}
            </span>
          </div>
          {connection.error_message && (
            <div className="rounded-lg bg-destructive/10 p-3 text-sm text-destructive">
              {connection.error_message}
            </div>
          )}
          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm" onClick={loadConnection}>
              <RefreshCw className="mr-2 h-4 w-4" />
              {t('refresh')}
            </Button>
            <Button variant="outline" size="sm" asChild>
              <Link href={connection.url} target="_blank">
                <ExternalLink className="mr-2 h-4 w-4" />
                {t('openXapplets')}
              </Link>
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

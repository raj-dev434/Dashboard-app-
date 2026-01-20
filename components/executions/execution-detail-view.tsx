'use client';

import { useTranslations } from 'next-intl';
import { useRouter } from 'next/navigation';
import { useExecution, useRetryExecution } from '@/lib/hooks/use-executions';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { ExecutionStatusBadge } from './execution-status-badge';
import { ExecutionLogsViewer } from './execution-logs-viewer';
import { ArrowLeft, RefreshCw, ExternalLink, CheckCircle2, XCircle } from 'lucide-react';
import Link from 'next/link';

interface ExecutionDetailViewProps {
  executionId: string;
}

export function ExecutionDetailView({ executionId }: ExecutionDetailViewProps) {
  const t = useTranslations('executions');
  const router = useRouter();
  const { data: execution, isLoading } = useExecution(executionId);
  const retryExecution = useRetryExecution();

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-8">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
      </div>
    );
  }

  if (!execution) {
    return (
      <div className="text-center py-8">
        <p className="text-muted-foreground">{t('notFound')}</p>
        <Link href="/executions">
          <Button variant="outline" className="mt-4">
            <ArrowLeft className="mr-2 h-4 w-4" />
            {t('back')}
          </Button>
        </Link>
      </div>
    );
  }

  const handleRetry = async () => {
    try {
      await retryExecution.mutateAsync(executionId);
    } catch (err) {
      // Error handling
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Link href="/executions">
            <Button variant="ghost" size="icon">
              <ArrowLeft className="h-4 w-4" />
            </Button>
          </Link>
          <div>
            <h1 className="text-3xl font-bold tracking-tight">{t(`types.${execution.type}`)}</h1>
            <div className="flex items-center gap-2 mt-2">
              <ExecutionStatusBadge status={execution.status} />
              {execution.site_domain && (
                <Badge variant="outline">{execution.site_domain}</Badge>
              )}
            </div>
          </div>
        </div>
        {execution.status === 'failed' && (
          <Button onClick={handleRetry} disabled={retryExecution.isPending}>
            <RefreshCw className={`mr-2 h-4 w-4 ${retryExecution.isPending ? 'animate-spin' : ''}`} />
            {t('retry')}
          </Button>
        )}
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>{t('details.title')}</CardTitle>
            <CardDescription>{t('details.description')}</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex justify-between">
              <span className="text-sm text-muted-foreground">{t('details.type')}</span>
              <span className="text-sm font-medium">{t(`types.${execution.type}`)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-sm text-muted-foreground">{t('details.status')}</span>
              <ExecutionStatusBadge status={execution.status} />
            </div>
            <div className="flex justify-between">
              <span className="text-sm text-muted-foreground">{t('details.createdAt')}</span>
              <span className="text-sm font-medium">
                {new Date(execution.created_at).toLocaleString()}
              </span>
            </div>
            {execution.completed_at && (
              <div className="flex justify-between">
                <span className="text-sm text-muted-foreground">{t('details.completedAt')}</span>
                <span className="text-sm font-medium">
                  {new Date(execution.completed_at).toLocaleString()}
                </span>
              </div>
            )}
            {execution.error && (
              <div className="pt-4 border-t">
                <div className="flex items-start gap-2">
                  <XCircle className="h-4 w-4 text-destructive mt-0.5" />
                  <div className="flex-1">
                    <p className="text-sm font-medium text-destructive">{t('details.error')}</p>
                    <p className="text-sm text-muted-foreground mt-1">{execution.error}</p>
                  </div>
                </div>
              </div>
            )}
          </CardContent>
        </Card>

        {execution.result && (
          <Card>
            <CardHeader>
              <CardTitle>{t('outcome.title')}</CardTitle>
              <CardDescription>{t('outcome.description')}</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center gap-2">
                {execution.result.success ? (
                  <CheckCircle2 className="h-5 w-5 text-green-500" />
                ) : (
                  <XCircle className="h-5 w-5 text-destructive" />
                )}
                <span className="font-medium">
                  {execution.result.success ? t('outcome.success') : t('outcome.failed')}
                </span>
              </div>
              {execution.result.wordpress_post_id && (
                <div className="flex justify-between">
                  <span className="text-sm text-muted-foreground">{t('outcome.postId')}</span>
                  <span className="text-sm font-medium">{execution.result.wordpress_post_id}</span>
                </div>
              )}
              {execution.result.wordpress_url && (
                <div className="pt-2">
                  <a
                    href={execution.result.wordpress_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-sm text-primary hover:underline"
                  >
                    {t('outcome.viewPost')}
                    <ExternalLink className="h-3 w-3" />
                  </a>
                </div>
              )}
            </CardContent>
          </Card>
        )}
      </div>

      <ExecutionLogsViewer executionId={executionId} />
    </div>
  );
}

'use client';

import { useTranslations } from 'next-intl';
import Link from 'next/link';
import { useExecutions } from '@/lib/hooks/use-executions';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { ExecutionStatusBadge } from './execution-status-badge';
import { Loader2, ExternalLink } from 'lucide-react';

interface ExecutionListProps {
  siteId?: string;
  status?: 'pending' | 'in_progress' | 'completed' | 'failed';
}

export function ExecutionList({ siteId, status }: ExecutionListProps) {
  const t = useTranslations('executions');
  const { data, isLoading } = useExecutions({ siteId, status });

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-8">
        <Loader2 className="h-6 w-6 animate-spin text-primary" />
      </div>
    );
  }

  const executions = data?.data || [];

  return (
    <div className="space-y-4">
      {executions.length === 0 ? (
        <Card>
          <CardContent className="flex flex-col items-center justify-center py-12">
            <p className="text-muted-foreground">{t('noExecutions')}</p>
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-2">
          {executions.map((execution) => (
            <Link key={execution.id} href={`/executions/${execution.id}`}>
              <Card className="hover:shadow-md transition-shadow cursor-pointer">
                <CardContent className="p-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4 flex-1">
                      <ExecutionStatusBadge status={execution.status} />
                      <div className="flex-1">
                        <div className="flex items-center gap-2">
                          <span className="font-medium">{t(`types.${execution.type}`)}</span>
                          {execution.site_domain && (
                            <Badge variant="outline" className="text-xs">
                              {execution.site_domain}
                            </Badge>
                          )}
                        </div>
                        <div className="flex items-center gap-4 mt-1 text-sm text-muted-foreground">
                          <span>{t('createdAt')}: {new Date(execution.created_at).toLocaleString()}</span>
                          {execution.completed_at && (
                            <span>{t('completedAt')}: {new Date(execution.completed_at).toLocaleString()}</span>
                          )}
                        </div>
                        {execution.error && (
                          <p className="text-sm text-destructive mt-1">{execution.error}</p>
                        )}
                      </div>
                    </div>
                    <Button variant="ghost" size="icon">
                      <ExternalLink className="h-4 w-4" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}

'use client';

import { useState, useEffect } from 'react';
import { useTranslations } from 'next-intl';
import { apiClient, API_ENDPOINTS } from '@/lib/api';
import type { XappletsWorkflow } from '@/lib/api/types';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Switch } from '@/components/ui/switch';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Loader2, Play, Settings, Activity, AlertCircle, FileText, Zap, Database } from 'lucide-react';
import Link from 'next/link';

export function XappletsWorkflowList() {
  const t = useTranslations('xapplets.workflows');
  const [workflows, setWorkflows] = useState<XappletsWorkflow[]>([]);
  const [loading, setLoading] = useState(true);
  const [executing, setExecuting] = useState<string | null>(null);

  useEffect(() => {
    loadWorkflows();
  }, []);

  const loadWorkflows = async () => {
    setLoading(true);
    try {
      const data = await apiClient.get<XappletsWorkflow[] | { workflows: XappletsWorkflow[] }>(
        API_ENDPOINTS.XAPPLETS.WORKFLOWS.LIST
      );
      const workflowsList = Array.isArray(data) ? data : (data as { workflows: XappletsWorkflow[] }).workflows || [];
      setWorkflows(workflowsList);
    } catch (err) {
      console.error('Failed to load workflows:', err);
      setWorkflows([]);
    } finally {
      setLoading(false);
    }
  };

  const toggleWorkflow = async (workflowId: string, enabled: boolean) => {
    try {
      if (enabled) {
        await apiClient.post(API_ENDPOINTS.XAPPLETS.WORKFLOWS.ENABLE(workflowId));
      } else {
        await apiClient.post(API_ENDPOINTS.XAPPLETS.WORKFLOWS.DISABLE(workflowId));
      }
      setWorkflows((prev) => prev.map((w) => (w.id === workflowId ? { ...w, enabled } : w)));
    } catch (err) {
      console.error('Failed to toggle workflow:', err);
      alert(t('toggleError'));
    }
  };

  const executeWorkflow = async (workflowId: string) => {
    setExecuting(workflowId);
    try {
      await apiClient.post(API_ENDPOINTS.XAPPLETS.WORKFLOWS.EXECUTE(workflowId));
      alert(t('executeSuccess'));
      await loadWorkflows();
    } catch (err) {
      alert(t('executeError'));
    } finally {
      setExecuting(null);
    }
  };

  const typeIcons = {
    data_collection: Database,
    alert: AlertCircle,
    report_generation: FileText,
    event_driven: Zap,
    custom: Settings,
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center py-12">
        <Loader2 className="h-6 w-6 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div>
        <h2 className="text-2xl font-bold">{t('title')}</h2>
        <p className="text-muted-foreground">{t('description')}</p>
      </div>

      {workflows.length === 0 ? (
        <Card>
          <CardContent className="py-12 text-center">
            <Activity className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
            <p className="text-muted-foreground">{t('noWorkflows')}</p>
          </CardContent>
        </Card>
      ) : (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {workflows.map((workflow) => {
            const Icon = typeIcons[workflow.type] || Activity;
            return (
              <Card key={workflow.id}>
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div className="flex items-center gap-2">
                      <Icon className="h-5 w-5 text-muted-foreground" />
                      <CardTitle className="text-lg">{workflow.name}</CardTitle>
                    </div>
                    <Switch
                      checked={workflow.enabled}
                      onCheckedChange={(checked) => toggleWorkflow(workflow.id, checked)}
                    />
                  </div>
                  {workflow.description && (
                    <CardDescription>{workflow.description}</CardDescription>
                  )}
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-muted-foreground">{t('type')}</span>
                      <Badge variant="secondary">{t(`types.${workflow.type}`)}</Badge>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-muted-foreground">{t('status')}</span>
                      <Badge
                        variant={
                          workflow.status === 'active'
                            ? 'default'
                            : workflow.status === 'error'
                            ? 'destructive'
                            : 'secondary'
                        }
                      >
                        {t(`status.${workflow.status}`)}
                      </Badge>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-muted-foreground">{t('executions')}</span>
                      <span>{workflow.execution_count}</span>
                    </div>
                    {workflow.last_executed && (
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-muted-foreground">{t('lastExecuted')}</span>
                        <span>{new Date(workflow.last_executed).toLocaleDateString()}</span>
                      </div>
                    )}
                    <div className="flex items-center gap-2 pt-2 border-t">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => executeWorkflow(workflow.id)}
                        disabled={executing === workflow.id || !workflow.enabled}
                        className="flex-1"
                      >
                        {executing === workflow.id ? (
                          <>
                            <Loader2 className="mr-2 h-3 w-3 animate-spin" />
                            {t('executing')}
                          </>
                        ) : (
                          <>
                            <Play className="mr-2 h-3 w-3" />
                            {t('execute')}
                          </>
                        )}
                      </Button>
                      <Button variant="outline" size="sm" asChild>
                        <Link href={`/dashboard/xapplets/workflows/${workflow.id}`}>
                          <Settings className="h-3 w-3" />
                        </Link>
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      )}
    </div>
  );
}

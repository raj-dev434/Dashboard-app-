'use client';

import { XappletsStatus } from '@/components/xapplets/xapplets-status';
import { XappletsWorkflowList } from '@/components/xapplets/xapplets-workflow-list';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Activity, Workflow } from 'lucide-react';
import { useTranslations } from 'next-intl';

export default function XappletsPage() {
  const t = useTranslations('xapplets');

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight flex items-center gap-2">
          <Activity className="h-6 w-6" />
          {t('title')}
        </h1>
        <p className="text-muted-foreground mt-1">{t('description')}</p>
      </div>

      <Tabs defaultValue="status" className="space-y-6">
        <TabsList>
          <TabsTrigger value="status" className="flex items-center gap-2">
            <Activity className="h-4 w-4" />
            {t('tabs.status')}
          </TabsTrigger>
          <TabsTrigger value="workflows" className="flex items-center gap-2">
            <Workflow className="h-4 w-4" />
            {t('tabs.workflows')}
          </TabsTrigger>
        </TabsList>

        <TabsContent value="status" className="space-y-6">
          <XappletsStatus />
        </TabsContent>

        <TabsContent value="workflows" className="space-y-6">
          <XappletsWorkflowList />
        </TabsContent>
      </Tabs>
    </div>
  );
}

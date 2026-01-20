'use client';

import { useTranslations } from 'next-intl';
import { useTasks } from '@/lib/hooks/use-tasks';
import { TaskChecklistItem } from './task-checklist-item';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Loader2 } from 'lucide-react';

interface TaskChecklistProps {
  insightId: string;
}

export function TaskChecklist({ insightId }: TaskChecklistProps) {
  const t = useTranslations('tasks.checklist');
  const { data, isLoading } = useTasks({ insightId });

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-8">
        <Loader2 className="h-6 w-6 animate-spin text-primary" />
      </div>
    );
  }

  const tasks = data?.data || [];
  const doneCount = tasks.filter((t) => t.status === 'done').length;
  const totalCount = tasks.length;
  const progress = totalCount > 0 ? (doneCount / totalCount) * 100 : 0;

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle>{t('title')}</CardTitle>
            <CardDescription>{t('description')}</CardDescription>
          </div>
          <div className="text-sm text-muted-foreground">
            {doneCount} / {totalCount} {t('completed')}
          </div>
        </div>
      </CardHeader>
      <CardContent className="space-y-2">
        {tasks.length === 0 ? (
          <div className="text-center py-8 text-muted-foreground text-sm">
            {t('noTasks')}
          </div>
        ) : (
          <>
            <div className="space-y-2">
              {tasks.map((task) => (
                <TaskChecklistItem key={task.id} task={task} />
              ))}
            </div>
            {totalCount > 0 && (
              <div className="pt-4 border-t">
                <div className="flex items-center justify-between text-sm mb-2">
                  <span className="text-muted-foreground">{t('progress')}</span>
                  <span className="font-medium">{Math.round(progress)}%</span>
                </div>
                <div className="w-full bg-secondary rounded-full h-2">
                  <div
                    className="bg-primary h-2 rounded-full transition-all"
                    style={{ width: `${progress}%` }}
                  />
                </div>
              </div>
            )}
          </>
        )}
      </CardContent>
    </Card>
  );
}

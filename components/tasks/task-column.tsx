'use client';

import { useTranslations } from 'next-intl';
import { TaskCard } from './task-card';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import type { Task } from '@/lib/hooks/use-tasks';

interface TaskColumnProps {
  title: string;
  status: 'todo' | 'in_progress' | 'done';
  tasks: Task[];
  insightId?: string;
}

export function TaskColumn({ title, status, tasks, insightId }: TaskColumnProps) {
  const t = useTranslations('tasks.board');

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center justify-between">
          <span>{title}</span>
          <span className="text-sm font-normal text-muted-foreground">
            {tasks.length}
          </span>
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-2 min-h-[400px]">
        {tasks.length === 0 ? (
          <div className="text-center py-8 text-muted-foreground text-sm">
            {t('noTasks')}
          </div>
        ) : (
          tasks.map((task) => (
            <TaskCard key={task.id} task={task} insightId={insightId} />
          ))
        )}
      </CardContent>
    </Card>
  );
}

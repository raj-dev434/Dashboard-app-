'use client';

import { useTranslations } from 'next-intl';
import { useTasks } from '@/lib/hooks/use-tasks';
import { TaskColumn } from './task-column';
import { Loader2 } from 'lucide-react';

interface TaskBoardProps {
  insightId?: string;
}

export function TaskBoard({ insightId }: TaskBoardProps) {
  const t = useTranslations('tasks.board');
  const { data: todoTasks } = useTasks({ insightId, status: 'todo' });
  const { data: inProgressTasks } = useTasks({ insightId, status: 'in_progress' });
  const { data: doneTasks } = useTasks({ insightId, status: 'done' });

  const isLoading = !todoTasks || !inProgressTasks || !doneTasks;

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-8">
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

      <div className="grid gap-4 md:grid-cols-3">
        <TaskColumn
          title={t('columns.todo')}
          status="todo"
          tasks={todoTasks?.data || []}
          insightId={insightId}
        />
        <TaskColumn
          title={t('columns.inProgress')}
          status="in_progress"
          tasks={inProgressTasks?.data || []}
          insightId={insightId}
        />
        <TaskColumn
          title={t('columns.done')}
          status="done"
          tasks={doneTasks?.data || []}
          insightId={insightId}
        />
      </div>
    </div>
  );
}

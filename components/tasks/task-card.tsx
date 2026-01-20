'use client';

import { useState } from 'react';
import { useTranslations } from 'next-intl';
import { useRouter } from 'next/navigation';
import { useUpdateTaskStatus } from '@/lib/hooks/use-tasks';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Checkbox } from '@/components/ui/checkbox';
import { Button } from '@/components/ui/button';
import { MoreVertical, Edit } from 'lucide-react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { TaskNotesDialog } from './task-notes-dialog';
import type { Task } from '@/lib/hooks/use-tasks';

interface TaskCardProps {
  task: Task;
  insightId?: string;
}

export function TaskCard({ task, insightId }: TaskCardProps) {
  const t = useTranslations('tasks');
  const router = useRouter();
  const updateStatus = useUpdateTaskStatus();
  const [notesOpen, setNotesOpen] = useState(false);

  const handleStatusChange = async (checked: boolean) => {
    const newStatus = checked ? 'done' : 'todo';
    try {
      await updateStatus.mutateAsync({ taskId: task.id, status: newStatus });
    } catch (err) {
      // Error handling
    }
  };

  const handleMoveToInProgress = async () => {
    try {
      await updateStatus.mutateAsync({ taskId: task.id, status: 'in_progress' });
    } catch (err) {
      // Error handling
    }
  };

  const priorityColors = {
    high: 'destructive',
    medium: 'default',
    low: 'secondary',
  } as const;

  return (
    <>
      <Card className="hover:shadow-md transition-shadow">
        <CardContent className="p-4">
          <div className="flex items-start gap-3">
            <Checkbox
              checked={task.status === 'done'}
              onCheckedChange={handleStatusChange}
              className="mt-1"
            />
            <div className="flex-1 space-y-2">
              <div className="flex items-start justify-between gap-2">
                <div className="flex-1">
                  <h4 className="font-medium text-sm leading-tight">{task.title}</h4>
                  {task.description && (
                    <p className="text-xs text-muted-foreground mt-1 line-clamp-2">
                      {task.description}
                    </p>
                  )}
                </div>
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" size="icon" className="h-6 w-6">
                      <MoreVertical className="h-4 w-4" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end">
                    {task.status !== 'in_progress' && (
                      <DropdownMenuItem onClick={handleMoveToInProgress}>
                        {t('actions.moveToInProgress')}
                      </DropdownMenuItem>
                    )}
                    <DropdownMenuItem onClick={() => setNotesOpen(true)}>
                      <Edit className="mr-2 h-4 w-4" />
                      {t('actions.editNotes')}
                    </DropdownMenuItem>
                    {insightId && (
                      <DropdownMenuItem
                        onClick={() => router.push(`/insights/${insightId}`)}
                      >
                        {t('actions.viewInsight')}
                      </DropdownMenuItem>
                    )}
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>
              <div className="flex items-center gap-2 flex-wrap">
                <Badge variant={priorityColors[task.priority]} className="text-xs">
                  {t(`priority.${task.priority}`)}
                </Badge>
                {task.notes && (
                  <span className="text-xs text-muted-foreground">
                    {t('hasNotes')}
                  </span>
                )}
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      <TaskNotesDialog
        task={task}
        open={notesOpen}
        onOpenChange={setNotesOpen}
      />
    </>
  );
}

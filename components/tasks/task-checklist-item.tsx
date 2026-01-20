'use client';

import { useTranslations } from 'next-intl';
import { useUpdateTaskStatus } from '@/lib/hooks/use-tasks';
import { Checkbox } from '@/components/ui/checkbox';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Edit } from 'lucide-react';
import { TaskNotesDialog } from './task-notes-dialog';
import { useState } from 'react';
import type { Task } from '@/lib/hooks/use-tasks';

interface TaskChecklistItemProps {
  task: Task;
}

export function TaskChecklistItem({ task }: TaskChecklistItemProps) {
  const t = useTranslations('tasks');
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

  const priorityColors = {
    high: 'destructive',
    medium: 'default',
    low: 'secondary',
  } as const;

  return (
    <>
      <div className="flex items-start gap-3 p-3 border rounded-lg hover:bg-accent/50 transition-colors">
        <Checkbox
          checked={task.status === 'done'}
          onCheckedChange={handleStatusChange}
          className="mt-1"
        />
        <div className="flex-1 space-y-1">
          <div className="flex items-start justify-between gap-2">
            <div className="flex-1">
              <div className="flex items-center gap-2">
                <span
                  className={`text-sm font-medium ${
                    task.status === 'done' ? 'line-through text-muted-foreground' : ''
                  }`}
                >
                  {task.title}
                </span>
                <Badge variant={priorityColors[task.priority]} className="text-xs">
                  {t(`priority.${task.priority}`)}
                </Badge>
              </div>
              {task.description && (
                <p className="text-xs text-muted-foreground mt-1">{task.description}</p>
              )}
            </div>
            <Button
              variant="ghost"
              size="icon"
              className="h-6 w-6"
              onClick={() => setNotesOpen(true)}
            >
              <Edit className="h-3 w-3" />
            </Button>
          </div>
          {task.notes && (
            <p className="text-xs text-muted-foreground italic">{task.notes}</p>
          )}
        </div>
      </div>

      <TaskNotesDialog
        task={task}
        open={notesOpen}
        onOpenChange={setNotesOpen}
      />
    </>
  );
}

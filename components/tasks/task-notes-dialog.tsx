'use client';

import { useState, useEffect } from 'react';
import { useTranslations } from 'next-intl';
import { useUpdateTaskNotes } from '@/lib/hooks/use-tasks';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Loader2 } from 'lucide-react';
import type { Task } from '@/lib/hooks/use-tasks';

interface TaskNotesDialogProps {
  task: Task;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function TaskNotesDialog({ task, open, onOpenChange }: TaskNotesDialogProps) {
  const t = useTranslations('tasks.notes');
  const updateNotes = useUpdateTaskNotes();
  const [notes, setNotes] = useState(task.notes || '');

  useEffect(() => {
    if (open) {
      setNotes(task.notes || '');
    }
  }, [open, task.notes]);

  const handleSave = async () => {
    try {
      await updateNotes.mutateAsync({ taskId: task.id, notes });
      onOpenChange(false);
    } catch (err) {
      // Error handling
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>{t('title')}</DialogTitle>
          <DialogDescription>{t('description', { title: task.title })}</DialogDescription>
        </DialogHeader>
        <div className="space-y-4 py-4">
          <div className="space-y-2">
            <Label htmlFor="notes">{t('label')}</Label>
            <Textarea
              id="notes"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder={t('placeholder')}
              rows={6}
            />
          </div>
        </div>
        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            {t('cancel')}
          </Button>
          <Button onClick={handleSave} disabled={updateNotes.isPending}>
            {updateNotes.isPending ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                {t('saving')}
              </>
            ) : (
              t('save')
            )}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

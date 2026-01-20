'use client';

import { Badge } from '@/components/ui/badge';
import { Clock, CheckCircle2, XCircle, Loader2 } from 'lucide-react';
import type { Execution } from '@/lib/hooks/use-executions';

interface ExecutionStatusBadgeProps {
  status: Execution['status'];
}

export function ExecutionStatusBadge({ status }: ExecutionStatusBadgeProps) {
  const variants = {
    pending: { variant: 'secondary' as const, icon: Clock, label: 'Pending' },
    in_progress: { variant: 'default' as const, icon: Loader2, label: 'In Progress' },
    completed: { variant: 'default' as const, icon: CheckCircle2, label: 'Completed' },
    failed: { variant: 'destructive' as const, icon: XCircle, label: 'Failed' },
  };

  const config = variants[status];
  const Icon = config.icon;

  return (
    <Badge variant={config.variant} className="flex items-center gap-1">
      {status === 'in_progress' ? (
        <Icon className="h-3 w-3 animate-spin" />
      ) : (
        <Icon className="h-3 w-3" />
      )}
      {config.label}
    </Badge>
  );
}

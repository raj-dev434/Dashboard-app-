'use client';

import { Badge } from '@/components/ui/badge';
import { AlertCircle, AlertTriangle, Info } from 'lucide-react';
import type { Insight } from '@/lib/api/types';

interface InsightPriorityBadgeProps {
  priority: Insight['priority'];
}

export function InsightPriorityBadge({ priority }: InsightPriorityBadgeProps) {
  switch (priority) {
    case 'high':
      return (
        <Badge variant="destructive" className="flex items-center gap-1">
          <AlertCircle className="h-3 w-3" />
          High
        </Badge>
      );
    case 'medium':
      return (
        <Badge variant="secondary" className="flex items-center gap-1">
          <AlertTriangle className="h-3 w-3" />
          Medium
        </Badge>
      );
    case 'low':
      return (
        <Badge variant="outline" className="flex items-center gap-1">
          <Info className="h-3 w-3" />
          Low
        </Badge>
      );
    default:
      return <Badge variant="outline">{priority}</Badge>;
  }
}

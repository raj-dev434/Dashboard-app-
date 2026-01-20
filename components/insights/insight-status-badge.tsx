'use client';

import { Badge } from '@/components/ui/badge';
import { CheckCircle2, XCircle, Clock, PlayCircle } from 'lucide-react';
import type { Insight } from '@/lib/api/types';

interface InsightStatusBadgeProps {
  status: Insight['status'];
}

export function InsightStatusBadge({ status }: InsightStatusBadgeProps) {
  switch (status) {
    case 'pending':
      return (
        <Badge variant="outline" className="flex items-center gap-1">
          <Clock className="h-3 w-3" />
          Pending
        </Badge>
      );
    case 'approved':
      return (
        <Badge variant="default" className="bg-green-600 flex items-center gap-1">
          <CheckCircle2 className="h-3 w-3" />
          Approved
        </Badge>
      );
    case 'rejected':
      return (
        <Badge variant="secondary" className="flex items-center gap-1">
          <XCircle className="h-3 w-3" />
          Rejected
        </Badge>
      );
    case 'executed':
      return (
        <Badge variant="default" className="bg-blue-600 flex items-center gap-1">
          <PlayCircle className="h-3 w-3" />
          Executed
        </Badge>
      );
    default:
      return <Badge variant="outline">{status}</Badge>;
  }
}

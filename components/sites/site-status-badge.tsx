'use client';

import { Badge } from '@/components/ui/badge';
import { CheckCircle2, XCircle, AlertCircle, Clock } from 'lucide-react';
import type { Site } from '@/lib/api/types';

interface SiteStatusBadgeProps {
  status: Site['status'];
}

export function SiteStatusBadge({ status }: SiteStatusBadgeProps) {
  switch (status) {
    case 'connected':
      return (
        <Badge variant="default" className="bg-green-600">
          <CheckCircle2 className="h-3 w-3 mr-1" />
          Connected
        </Badge>
      );
    case 'disconnected':
      return (
        <Badge variant="secondary">
          <XCircle className="h-3 w-3 mr-1" />
          Disconnected
        </Badge>
      );
    case 'error':
      return (
        <Badge variant="destructive">
          <AlertCircle className="h-3 w-3 mr-1" />
          Error
        </Badge>
      );
    case 'pending':
      return (
        <Badge variant="outline">
          <Clock className="h-3 w-3 mr-1" />
          Pending
        </Badge>
      );
    default:
      return <Badge variant="outline">{status}</Badge>;
  }
}

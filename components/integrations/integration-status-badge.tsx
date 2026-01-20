import { Badge } from '@/components/ui/badge';
import { CheckCircle2, XCircle, AlertCircle } from 'lucide-react';

interface IntegrationStatusBadgeProps {
  status: 'connected' | 'disconnected' | 'error';
}

export function IntegrationStatusBadge({ status }: IntegrationStatusBadgeProps) {
  if (status === 'connected') {
    return (
      <Badge variant="default" className="bg-green-600 hover:bg-green-700">
        <CheckCircle2 className="h-3 w-3 mr-1" />
        Connected
      </Badge>
    );
  }

  if (status === 'error') {
    return (
      <Badge variant="destructive">
        <XCircle className="h-3 w-3 mr-1" />
        Error
      </Badge>
    );
  }

  return (
    <Badge variant="secondary">
      <AlertCircle className="h-3 w-3 mr-1" />
      Disconnected
    </Badge>
  );
}

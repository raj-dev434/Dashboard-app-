'use client';

import { useParams } from 'next/navigation';
import { ExecutionDetailView } from '@/components/executions/execution-detail-view';

export default function ExecutionDetailPage() {
  const params = useParams();
  const executionId = params.id as string;

  return <ExecutionDetailView executionId={executionId} />;
}

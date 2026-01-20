'use client';

import { useParams } from 'next/navigation';
import { InsightDetailView } from '@/components/insights/insight-detail-view';

export default function InsightDetailPage() {
  const params = useParams();
  const insightId = params.id as string;

  return <InsightDetailView insightId={insightId} />;
}

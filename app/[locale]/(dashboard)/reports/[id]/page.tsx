'use client';

import { useParams } from 'next/navigation';
import { ReportDetailView } from '@/components/reports/report-detail-view';

export default function ReportDetailPage() {
  const params = useParams();
  const reportId = params.id as string;

  return <ReportDetailView reportId={reportId} />;
}

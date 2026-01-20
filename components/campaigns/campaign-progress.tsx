'use client';

import { useTranslations } from 'next-intl';
import { Progress } from '@/components/ui/progress';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { CheckCircle2, Clock, FileText } from 'lucide-react';
import type { CampaignDetail } from '@/lib/hooks/use-campaigns';

interface CampaignProgressProps {
  campaign: CampaignDetail;
}

export function CampaignProgress({ campaign }: CampaignProgressProps) {
  const t = useTranslations('campaigns.progress');

  const { progress } = campaign;
  const totalProgress = progress.total > 0 ? (progress.generated / progress.total) * 100 : 0;
  const publishedProgress = progress.total > 0 ? (progress.published / progress.total) * 100 : 0;

  return (
    <Card>
      <CardHeader>
        <CardTitle>{t('title')}</CardTitle>
        <CardDescription>{t('description')}</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-2">
          <div className="flex justify-between text-sm">
            <span>{t('generated')}</span>
            <span className="font-medium">
              {progress.generated} / {progress.total}
            </span>
          </div>
          <Progress value={totalProgress} className="h-2" />
        </div>

        <div className="space-y-2">
          <div className="flex justify-between text-sm">
            <span>{t('published')}</span>
            <span className="font-medium">
              {progress.published} / {progress.total}
            </span>
          </div>
          <Progress value={publishedProgress} className="h-2" />
        </div>

        <div className="grid grid-cols-3 gap-4 pt-4">
          <div className="text-center">
            <div className="flex items-center justify-center mb-2">
              <FileText className="h-5 w-5 text-muted-foreground" />
            </div>
            <div className="text-2xl font-bold">{progress.total}</div>
            <div className="text-xs text-muted-foreground">{t('total')}</div>
          </div>
          <div className="text-center">
            <div className="flex items-center justify-center mb-2">
              <Clock className="h-5 w-5 text-yellow-500" />
            </div>
            <div className="text-2xl font-bold">{progress.pending}</div>
            <div className="text-xs text-muted-foreground">{t('pending')}</div>
          </div>
          <div className="text-center">
            <div className="flex items-center justify-center mb-2">
              <CheckCircle2 className="h-5 w-5 text-green-500" />
            </div>
            <div className="text-2xl font-bold">{progress.published}</div>
            <div className="text-xs text-muted-foreground">{t('published')}</div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

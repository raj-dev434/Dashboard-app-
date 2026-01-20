'use client';

import { useTranslations } from 'next-intl';
import { useParams, useRouter } from 'next/navigation';
import { useCampaign } from '@/lib/hooks/use-campaigns';
import { CampaignProgress } from '@/components/campaigns/campaign-progress';
import { BatchApprovalUI } from '@/components/campaigns/batch-approval-ui';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { ArrowLeft, Loader2 } from 'lucide-react';
import Link from 'next/link';

export default function CampaignDetailPage() {
  const t = useTranslations('campaigns');
  const params = useParams();
  const router = useRouter();
  const campaignId = params.id as string;

  const { data: campaign, isLoading } = useCampaign(campaignId);

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-8">
        <Loader2 className="h-6 w-6 animate-spin text-primary" />
      </div>
    );
  }

  if (!campaign) {
    return (
      <div className="text-center py-8">
        <p className="text-muted-foreground">{t('notFound')}</p>
        <Link href="/campaigns">
          <Button variant="outline" className="mt-4">
            <ArrowLeft className="mr-2 h-4 w-4" />
            {t('back')}
          </Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Link href="/campaigns">
            <Button variant="ghost" size="icon">
              <ArrowLeft className="h-4 w-4" />
            </Button>
          </Link>
          <div>
            <h1 className="text-3xl font-bold tracking-tight">{campaign.name}</h1>
            <div className="flex items-center gap-2 mt-2">
              <Badge
                variant={
                  campaign.status === 'active'
                    ? 'default'
                    : campaign.status === 'completed'
                    ? 'secondary'
                    : 'outline'
                }
              >
                {t(`status.${campaign.status}`)}
              </Badge>
              <span className="text-sm text-muted-foreground">
                {t('createdAt')}: {new Date(campaign.created_at).toLocaleDateString()}
              </span>
            </div>
          </div>
        </div>
      </div>

      <CampaignProgress campaign={campaign} />

      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>{t('keywords.title')}</CardTitle>
            <CardDescription>{t('keywords.description')}</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              {campaign.keywords.map((keyword, index) => (
                <div key={index} className="flex items-center justify-between p-2 border rounded">
                  <span className="font-medium">{keyword.keyword}</span>
                  <Badge variant="outline">{t(`keywords.status.${keyword.status}`)}</Badge>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>{t('settings.title')}</CardTitle>
            <CardDescription>{t('settings.description')}</CardDescription>
          </CardHeader>
          <CardContent className="space-y-2">
            <div className="flex justify-between">
              <span className="text-sm text-muted-foreground">{t('settings.goal')}</span>
              <span className="text-sm font-medium">{t(`settings.goals.${campaign.settings.goal}`)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-sm text-muted-foreground">{t('settings.tone')}</span>
              <span className="text-sm font-medium">{t(`settings.tones.${campaign.settings.tone}`)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-sm text-muted-foreground">{t('settings.language')}</span>
              <span className="text-sm font-medium">{campaign.settings.language.toUpperCase()}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-sm text-muted-foreground">{t('settings.autoPublish')}</span>
              <span className="text-sm font-medium">
                {campaign.settings.auto_publish ? t('common.yes') : t('common.no')}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-sm text-muted-foreground">{t('settings.batchSize')}</span>
              <span className="text-sm font-medium">{campaign.settings.batch_size}</span>
            </div>
          </CardContent>
        </Card>
      </div>

      <BatchApprovalUI campaignId={campaignId} />
    </div>
  );
}

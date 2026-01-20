'use client';

import { useTranslations } from 'next-intl';
import Link from 'next/link';
import { useCampaigns } from '@/lib/hooks/use-campaigns';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Plus, Loader2 } from 'lucide-react';

interface CampaignListProps {
  siteId?: string;
}

export function CampaignList({ siteId }: CampaignListProps) {
  const t = useTranslations('campaigns');
  const { data, isLoading } = useCampaigns({ siteId });

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-8">
        <Loader2 className="h-6 w-6 animate-spin text-primary" />
      </div>
    );
  }

  const campaigns = data?.data || [];

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold">{t('title')}</h2>
          <p className="text-muted-foreground">{t('description')}</p>
        </div>
        <Link href="/campaigns/new">
          <Button>
            <Plus className="mr-2 h-4 w-4" />
            {t('create')}
          </Button>
        </Link>
      </div>

      {campaigns.length === 0 ? (
        <Card>
          <CardContent className="flex flex-col items-center justify-center py-12">
            <p className="text-muted-foreground mb-4">{t('noCampaigns')}</p>
            <Link href="/campaigns/new">
              <Button>
                <Plus className="mr-2 h-4 w-4" />
                {t('createFirst')}
              </Button>
            </Link>
          </CardContent>
        </Card>
      ) : (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {campaigns.map((campaign) => {
            const progress = campaign.total_keywords > 0
              ? (campaign.posts_generated / campaign.total_keywords) * 100
              : 0;

            return (
              <Link key={campaign.id} href={`/campaigns/${campaign.id}`}>
                <Card className="hover:shadow-lg transition-shadow cursor-pointer">
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <CardTitle className="text-lg">{campaign.name}</CardTitle>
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
                    </div>
                    <CardDescription>
                      {t('keywordsCount', { count: campaign.total_keywords })}
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span>{t('progress')}</span>
                        <span className="font-medium">
                          {campaign.posts_generated} / {campaign.total_keywords}
                        </span>
                      </div>
                      <Progress value={progress} className="h-2" />
                    </div>
                    <div className="flex justify-between text-sm text-muted-foreground">
                      <span>{t('published', { count: campaign.posts_published })}</span>
                      <span>{new Date(campaign.created_at).toLocaleDateString()}</span>
                    </div>
                  </CardContent>
                </Card>
              </Link>
            );
          })}
        </div>
      )}
    </div>
  );
}

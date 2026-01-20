'use client';

import { useState } from 'react';
import { useTranslations } from 'next-intl';
import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useCreateCampaign } from '@/lib/hooks/use-campaigns';
import { useSites } from '@/lib/hooks/use-sites';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Switch } from '@/components/ui/switch';
import { KeywordInput } from './keyword-input';
import { Loader2 } from 'lucide-react';

const campaignSchema = z.object({
  name: z.string().min(1, 'Campaign name is required'),
  site_id: z.string().min(1, 'Site is required'),
  keywords: z.array(z.string()).min(1, 'At least one keyword is required'),
  goal: z.enum(['topical_authority', 'seo_optimization', 'engagement']),
  tone: z.enum(['professional', 'casual', 'technical']),
  language: z.enum(['en', 'nl', 'fr']),
  auto_publish: z.boolean(),
  batch_size: z.number().min(1).max(50),
});

type CampaignFormData = z.infer<typeof campaignSchema>;

export function CampaignCreationForm() {
  const t = useTranslations('campaigns.create');
  const router = useRouter();
  const { data: sitesData } = useSites();
  const createCampaign = useCreateCampaign();

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors },
  } = useForm<CampaignFormData>({
    resolver: zodResolver(campaignSchema),
    defaultValues: {
      name: '',
      site_id: '',
      keywords: [],
      goal: 'topical_authority',
      tone: 'professional',
      language: 'en',
      auto_publish: false,
      batch_size: 10,
    },
  });

  const keywords = watch('keywords');
  const autoPublish = watch('auto_publish');

  const onSubmit = async (data: CampaignFormData) => {
    try {
      const response = await createCampaign.mutateAsync({
        name: data.name,
        site_id: data.site_id,
        keywords: data.keywords,
        settings: {
          goal: data.goal,
          tone: data.tone,
          language: data.language,
          auto_publish: data.auto_publish,
          batch_size: data.batch_size,
        },
      });
      router.push(`/campaigns/${response.id}`);
    } catch (err) {
      alert(t('error.create'));
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      <div className="space-y-2">
        <Label htmlFor="name">{t('name')}</Label>
        <Input id="name" {...register('name')} placeholder={t('namePlaceholder')} />
        {errors.name && <p className="text-sm text-destructive">{errors.name.message}</p>}
      </div>

      <div className="space-y-2">
        <Label htmlFor="site_id">{t('site')}</Label>
        <Select onValueChange={(value) => setValue('site_id', value)}>
          <SelectTrigger>
            <SelectValue placeholder={t('sitePlaceholder')} />
          </SelectTrigger>
          <SelectContent>
            {sitesData?.data?.map((site) => (
              <SelectItem key={site.id} value={site.id}>
                {site.domain}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        {errors.site_id && <p className="text-sm text-destructive">{errors.site_id.message}</p>}
      </div>

      <div className="space-y-2">
        <Label>{t('keywords')}</Label>
        <KeywordInput
          keywords={keywords}
          onChange={(newKeywords) => setValue('keywords', newKeywords)}
        />
        {errors.keywords && <p className="text-sm text-destructive">{errors.keywords.message}</p>}
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="goal">{t('goal')}</Label>
          <Select onValueChange={(value: any) => setValue('goal', value)}>
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="topical_authority">{t('goals.topicalAuthority')}</SelectItem>
              <SelectItem value="seo_optimization">{t('goals.seoOptimization')}</SelectItem>
              <SelectItem value="engagement">{t('goals.engagement')}</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-2">
          <Label htmlFor="tone">{t('tone')}</Label>
          <Select onValueChange={(value: any) => setValue('tone', value)}>
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="professional">{t('tones.professional')}</SelectItem>
              <SelectItem value="casual">{t('tones.casual')}</SelectItem>
              <SelectItem value="technical">{t('tones.technical')}</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="language">{t('language')}</Label>
        <Select onValueChange={(value: any) => setValue('language', value)}>
          <SelectTrigger>
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="en">English</SelectItem>
            <SelectItem value="nl">Nederlands</SelectItem>
            <SelectItem value="fr">Français</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="space-y-2">
        <Label htmlFor="batch_size">{t('batchSize')}</Label>
        <Input
          id="batch_size"
          type="number"
          min="1"
          max="50"
          {...register('batch_size', { valueAsNumber: true })}
        />
        <p className="text-xs text-muted-foreground">{t('batchSizeHint')}</p>
      </div>

      <div className="flex items-center justify-between">
        <div className="space-y-0.5">
          <Label htmlFor="auto_publish">{t('autoPublish')}</Label>
          <p className="text-sm text-muted-foreground">{t('autoPublishDesc')}</p>
        </div>
        <Switch
          id="auto_publish"
          checked={autoPublish}
          onCheckedChange={(checked) => setValue('auto_publish', checked)}
        />
      </div>

      <Button type="submit" disabled={createCampaign.isPending} className="w-full">
        {createCampaign.isPending ? (
          <>
            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
            {t('creating')}
          </>
        ) : (
          t('create')
        )}
      </Button>
    </form>
  );
}

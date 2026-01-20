'use client';

import { useState } from 'react';
import { useTranslations } from 'next-intl';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useUpdateSite } from '@/lib/hooks/use-sites';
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
import type { SiteSettings } from '@/lib/api/types';

const settingsSchema = z.object({
  timezone: z.string().optional(),
  language: z.enum(['en', 'nl', 'fr']).optional(),
  report_frequency: z.enum(['daily', 'weekly', 'monthly']).optional(),
});

type SettingsFormData = z.infer<typeof settingsSchema>;

interface SiteSettingsFormProps {
  siteId: string;
  initialSettings?: SiteSettings;
}

export function SiteSettingsForm({ siteId, initialSettings }: SiteSettingsFormProps) {
  const t = useTranslations('sites.settings');
  const updateSite = useUpdateSite();
  const [isDirty, setIsDirty] = useState(false);

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors },
  } = useForm<SettingsFormData>({
    resolver: zodResolver(settingsSchema),
    defaultValues: {
      timezone: initialSettings?.timezone || 'UTC',
      language: (initialSettings?.language as 'en' | 'nl' | 'fr') || 'en',
      report_frequency: (initialSettings?.report_frequency as 'daily' | 'weekly' | 'monthly') || 'weekly',
    },
  });

  const onSubmit = async (data: SettingsFormData) => {
    try {
      await updateSite.mutateAsync({
        siteId,
        data: {
          settings: data,
        },
      });
      setIsDirty(false);
      alert(t('success'));
    } catch (err) {
      alert(t('error'));
    }
  };

  const timezone = watch('timezone');
  const language = watch('language');
  const reportFrequency = watch('report_frequency');

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <div className="space-y-2">
        <Label htmlFor="timezone">{t('timezone')}</Label>
        <Input
          id="timezone"
          {...register('timezone')}
          onChange={(e) => {
            register('timezone').onChange(e);
            setIsDirty(true);
          }}
        />
        {errors.timezone && (
          <p className="text-sm text-destructive">{errors.timezone.message}</p>
        )}
      </div>

      <div className="space-y-2">
        <Label htmlFor="language">{t('language')}</Label>
        <Select
          value={language}
          onValueChange={(value) => {
            setValue('language', value as 'en' | 'nl' | 'fr');
            setIsDirty(true);
          }}
        >
          <SelectTrigger>
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="en">English</SelectItem>
            <SelectItem value="nl">Nederlands</SelectItem>
            <SelectItem value="fr">Français</SelectItem>
          </SelectContent>
        </Select>
        {errors.language && (
          <p className="text-sm text-destructive">{errors.language.message}</p>
        )}
      </div>

      <div className="space-y-2">
        <Label htmlFor="report_frequency">{t('reportFrequency')}</Label>
        <Select
          value={reportFrequency}
          onValueChange={(value) => {
            setValue('report_frequency', value as 'daily' | 'weekly' | 'monthly');
            setIsDirty(true);
          }}
        >
          <SelectTrigger>
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="daily">{t('frequency.daily')}</SelectItem>
            <SelectItem value="weekly">{t('frequency.weekly')}</SelectItem>
            <SelectItem value="monthly">{t('frequency.monthly')}</SelectItem>
          </SelectContent>
        </Select>
        {errors.report_frequency && (
          <p className="text-sm text-destructive">{errors.report_frequency.message}</p>
        )}
      </div>

      {isDirty && (
        <Button type="submit" disabled={updateSite.isPending} className="w-full">
          {updateSite.isPending ? t('saving') : t('save')}
        </Button>
      )}
    </form>
  );
}

'use client';

import { useState, useEffect } from 'react';
import { useTranslations } from 'next-intl';
import { useTenant, useUpdateTenant } from '@/lib/hooks/use-tenant';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Loader2 } from 'lucide-react';

export function ScheduleSettingsForm() {
  const t = useTranslations('settings.schedule');
  const { data: tenant, isLoading } = useTenant();
  const updateTenant = useUpdateTenant();
  const [reportFrequency, setReportFrequency] = useState<string>('weekly');
  const [timezone, setTimezone] = useState<string>('UTC');
  const [isDirty, setIsDirty] = useState(false);

  useEffect(() => {
    if (tenant?.settings) {
      setReportFrequency(tenant.settings.report_frequency || 'weekly');
      setTimezone(tenant.settings.timezone || 'UTC');
    }
  }, [tenant]);

  const handleSave = async () => {
    try {
      await updateTenant.mutateAsync({
        settings: {
          ...tenant?.settings,
          report_frequency: reportFrequency as 'daily' | 'weekly' | 'monthly',
          timezone,
        },
      });
      setIsDirty(false);
      alert(t('success'));
    } catch (err) {
      alert(t('error'));
    }
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-8">
        <Loader2 className="h-6 w-6 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="space-y-2">
        <Label htmlFor="report_frequency">{t('reportFrequency')}</Label>
        <Select
          value={reportFrequency}
          onValueChange={(value) => {
            setReportFrequency(value);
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
        <p className="text-xs text-muted-foreground">{t('reportFrequencyHint')}</p>
      </div>

      <div className="space-y-2">
        <Label htmlFor="timezone">{t('timezone')}</Label>
        <Select
          value={timezone}
          onValueChange={(value) => {
            setTimezone(value);
            setIsDirty(true);
          }}
        >
          <SelectTrigger>
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="UTC">UTC</SelectItem>
            <SelectItem value="America/New_York">Eastern Time (ET)</SelectItem>
            <SelectItem value="America/Chicago">Central Time (CT)</SelectItem>
            <SelectItem value="America/Denver">Mountain Time (MT)</SelectItem>
            <SelectItem value="America/Los_Angeles">Pacific Time (PT)</SelectItem>
            <SelectItem value="Europe/London">London (GMT)</SelectItem>
            <SelectItem value="Europe/Amsterdam">Amsterdam (CET)</SelectItem>
            <SelectItem value="Europe/Paris">Paris (CET)</SelectItem>
            <SelectItem value="Asia/Tokyo">Tokyo (JST)</SelectItem>
          </SelectContent>
        </Select>
        <p className="text-xs text-muted-foreground">{t('timezoneHint')}</p>
      </div>

      {isDirty && (
        <Button onClick={handleSave} disabled={updateTenant.isPending}>
          {updateTenant.isPending ? t('saving') : t('save')}
        </Button>
      )}
    </div>
  );
}

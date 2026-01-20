'use client';

import { useTranslations } from 'next-intl';
import { useState } from 'react';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { Calendar } from 'lucide-react';

interface SchedulingUIProps {
  scheduledAt: string | null;
  onScheduledAtChange: (scheduledAt: string | null) => void;
}

export function SchedulingUI({ scheduledAt, onScheduledAtChange }: SchedulingUIProps) {
  const t = useTranslations('content.scheduling');
  const [isScheduled, setIsScheduled] = useState(!!scheduledAt);

  const handleToggle = (checked: boolean) => {
    setIsScheduled(checked);
    if (!checked) {
      onScheduledAtChange(null);
    } else {
      // Set default to tomorrow at 9 AM
      const tomorrow = new Date();
      tomorrow.setDate(tomorrow.getDate() + 1);
      tomorrow.setHours(9, 0, 0, 0);
      onScheduledAtChange(tomorrow.toISOString().slice(0, 16));
    }
  };

  const handleDateTimeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    if (value) {
      // Convert local datetime to ISO string
      const date = new Date(value);
      onScheduledAtChange(date.toISOString());
    } else {
      onScheduledAtChange(null);
    }
  };

  // Convert ISO string to local datetime format for input
  const getLocalDateTime = (isoString: string | null) => {
    if (!isoString) return '';
    const date = new Date(isoString);
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    const hours = String(date.getHours()).padStart(2, '0');
    const minutes = String(date.getMinutes()).padStart(2, '0');
    return `${year}-${month}-${day}T${hours}:${minutes}`;
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div className="space-y-0.5">
          <Label htmlFor="schedule-switch" className="flex items-center gap-2">
            <Calendar className="h-4 w-4" />
            {t('schedule')}
          </Label>
          <p className="text-sm text-muted-foreground">{t('description')}</p>
        </div>
        <Switch
          id="schedule-switch"
          checked={isScheduled}
          onCheckedChange={handleToggle}
        />
      </div>

      {isScheduled && (
        <div className="space-y-2">
          <Label htmlFor="scheduled_at">{t('dateTime')}</Label>
          <Input
            id="scheduled_at"
            type="datetime-local"
            value={getLocalDateTime(scheduledAt)}
            onChange={handleDateTimeChange}
            min={new Date().toISOString().slice(0, 16)}
          />
          {scheduledAt && (
            <p className="text-xs text-muted-foreground">
              {t('willPublish')}: {new Date(scheduledAt).toLocaleString()}
            </p>
          )}
        </div>
      )}
    </div>
  );
}

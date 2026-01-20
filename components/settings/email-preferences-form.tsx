'use client';

import { useState, useEffect } from 'react';
import { useTranslations } from 'next-intl';
import { useTenant, useUpdateTenant } from '@/lib/hooks/use-tenant';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { Loader2 } from 'lucide-react';

export function EmailPreferencesForm() {
  const t = useTranslations('settings.email');
  const { data: tenant, isLoading } = useTenant();
  const updateTenant = useUpdateTenant();
  const [emailNotifications, setEmailNotifications] = useState(false);
  const [isDirty, setIsDirty] = useState(false);

  useEffect(() => {
    if (tenant?.settings) {
      setEmailNotifications(tenant.settings.email_notifications ?? true);
    }
  }, [tenant]);

  const handleSave = async () => {
    try {
      await updateTenant.mutateAsync({
        settings: {
          ...tenant?.settings,
          email_notifications: emailNotifications,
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
      <div className="flex items-center justify-between">
        <div className="space-y-0.5">
          <Label htmlFor="email_notifications">{t('emailNotifications')}</Label>
          <p className="text-sm text-muted-foreground">{t('emailNotificationsDesc')}</p>
        </div>
        <Switch
          id="email_notifications"
          checked={emailNotifications}
          onCheckedChange={(checked) => {
            setEmailNotifications(checked);
            setIsDirty(true);
          }}
        />
      </div>

      {isDirty && (
        <Button onClick={handleSave} disabled={updateTenant.isPending}>
          {updateTenant.isPending ? t('saving') : t('save')}
        </Button>
      )}
    </div>
  );
}

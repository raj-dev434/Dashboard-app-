'use client';

import { useState, useEffect } from 'react';
import { useTranslations } from 'next-intl';
import { useRouter } from 'next/navigation';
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

export function LanguagePreferencesForm() {
  const t = useTranslations('settings.language');
  const router = useRouter();
  const { data: tenant, isLoading } = useTenant();
  const updateTenant = useUpdateTenant();
  const [language, setLanguage] = useState<string>('en');
  const [isDirty, setIsDirty] = useState(false);

  useEffect(() => {
    if (tenant?.settings) {
      setLanguage(tenant.settings.language || 'en');
    }
  }, [tenant]);

  const handleSave = async () => {
    try {
      await updateTenant.mutateAsync({
        settings: {
          ...tenant?.settings,
          language,
        },
      });
      setIsDirty(false);
      alert(t('success'));
      // Reload page to apply language change
      router.refresh();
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
        <Label htmlFor="language">{t('language')}</Label>
        <Select
          value={language}
          onValueChange={(value) => {
            setLanguage(value);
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
        <p className="text-xs text-muted-foreground">{t('languageHint')}</p>
      </div>

      {isDirty && (
        <Button onClick={handleSave} disabled={updateTenant.isPending}>
          {updateTenant.isPending ? t('saving') : t('save')}
        </Button>
      )}
    </div>
  );
}

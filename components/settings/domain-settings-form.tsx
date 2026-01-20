'use client';

import { useState, useEffect } from 'react';
import { useTranslations } from 'next-intl';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useTenant, useUpdateTenant } from '@/lib/hooks/use-tenant';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Loader2 } from 'lucide-react';

const domainSchema = z.object({
  name: z.string().min(1, 'Company name is required'),
});

type DomainFormData = z.infer<typeof domainSchema>;

export function DomainSettingsForm() {
  const t = useTranslations('settings.domain');
  const { data: tenant, isLoading } = useTenant();
  const updateTenant = useUpdateTenant();
  const [isDirty, setIsDirty] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<DomainFormData>({
    resolver: zodResolver(domainSchema),
    defaultValues: {
      name: '',
    },
  });

  useEffect(() => {
    if (tenant) {
      reset({
        name: tenant.name || '',
      });
    }
  }, [tenant, reset]);

  const onSubmit = async (data: DomainFormData) => {
    try {
      await updateTenant.mutateAsync({
        name: data.name,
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
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <div className="space-y-2">
        <Label htmlFor="name">{t('companyName')}</Label>
        <Input
          id="name"
          {...register('name', {
            onChange: () => setIsDirty(true),
          })}
          placeholder={t('companyNamePlaceholder')}
        />
        {errors.name && (
          <p className="text-sm text-destructive">{errors.name.message}</p>
        )}
        <p className="text-xs text-muted-foreground">{t('companyNameHint')}</p>
      </div>

      {isDirty && (
        <Button type="submit" disabled={updateTenant.isPending}>
          {updateTenant.isPending ? t('saving') : t('save')}
        </Button>
      )}
    </form>
  );
}

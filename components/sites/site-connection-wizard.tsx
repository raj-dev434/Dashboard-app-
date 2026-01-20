'use client';

import { useState } from 'react';
import { useTranslations } from 'next-intl';
import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useCreateSite, useConnectSite } from '@/lib/hooks/use-sites';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { AlertCircle, CheckCircle2, Loader2 } from 'lucide-react';
import type { Site } from '@/lib/api/types';

const siteSchema = z.object({
  domain: z.string().min(1, 'Domain is required'),
  url: z.string().url('Valid URL is required'),
  project_id: z.string().optional(),
  connection_method: z.enum(['plugin', 'api_key', 'oauth', 'manual']),
});

type SiteFormData = z.infer<typeof siteSchema>;

interface SiteConnectionWizardProps {
  onComplete?: (site: Site) => void;
}

export function SiteConnectionWizard({ onComplete }: SiteConnectionWizardProps) {
  const t = useTranslations('sites.connection');
  const router = useRouter();
  const [step, setStep] = useState<'form' | 'connecting' | 'complete'>('form');
  const [createdSite, setCreatedSite] = useState<Site | null>(null);
  const [connectionMethod, setConnectionMethod] = useState<'plugin' | 'api_key' | 'oauth' | 'manual'>('plugin');

  const createSite = useCreateSite();
  const connectSite = useConnectSite();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<SiteFormData>({
    resolver: zodResolver(siteSchema),
    defaultValues: {
      connection_method: 'plugin',
    },
  });

  const onSubmit = async (data: SiteFormData) => {
    try {
      setStep('connecting');
      const site = await createSite.mutateAsync({
        ...data,
        connection_method: connectionMethod,
      });
      setCreatedSite(site);

      // If manual, mark as complete
      if (connectionMethod === 'manual') {
        setStep('complete');
        if (onComplete) onComplete(site);
        return;
      }

      // For other methods, show connection instructions
      setStep('complete');
    } catch (err) {
      setStep('form');
      alert(t('error.create'));
    }
  };

  const handleConnect = async (connectionData: {
    api_key?: string;
    api_secret?: string;
    username?: string;
    application_password?: string;
  }) => {
    if (!createdSite) return;

    try {
      await connectSite.mutateAsync({
        siteId: createdSite.id,
        data: connectionData,
      });
      if (onComplete) onComplete(createdSite);
      router.push(`/dashboard/sites/${createdSite.id}`);
    } catch (err) {
      alert(t('error.connect'));
    }
  };

  if (step === 'connecting') {
    return (
      <Card>
        <CardContent className="py-12 text-center">
          <Loader2 className="h-8 w-8 animate-spin mx-auto mb-4 text-primary" />
          <p className="text-sm text-muted-foreground">{t('connecting')}</p>
        </CardContent>
      </Card>
    );
  }

  if (step === 'complete' && createdSite) {
    return (
      <Card>
        <CardContent className="py-12 text-center">
          <CheckCircle2 className="h-12 w-12 text-green-600 mx-auto mb-4" />
          <h3 className="text-lg font-semibold mb-2">{t('success.title')}</h3>
          <p className="text-sm text-muted-foreground mb-4">{t('success.description')}</p>
          <div className="flex gap-2 justify-center">
            <Button onClick={() => router.push(`/dashboard/sites/${createdSite.id}`)}>
              {t('success.viewSite')}
            </Button>
            <Button variant="outline" onClick={() => router.push('/dashboard/sites')}>
              {t('success.backToList')}
            </Button>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>{t('title')}</CardTitle>
        <CardDescription>{t('description')}</CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
          {/* Connection Method Selection */}
          <div className="space-y-2">
            <Label>{t('method')}</Label>
            <Tabs value={connectionMethod} onValueChange={(v) => setConnectionMethod(v as any)}>
              <TabsList className="grid w-full grid-cols-2">
                <TabsTrigger value="plugin">{t('methods.plugin')}</TabsTrigger>
                <TabsTrigger value="api_key">{t('methods.apiKey')}</TabsTrigger>
              </TabsList>
              <TabsContent value="plugin" className="mt-4">
                <div className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="domain">{t('domain')}</Label>
                    <Input
                      id="domain"
                      placeholder="example.com"
                      {...register('domain')}
                    />
                    {errors.domain && (
                      <p className="text-sm text-destructive">{errors.domain.message}</p>
                    )}
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="url">{t('url')}</Label>
                    <Input
                      id="url"
                      placeholder="https://example.com"
                      {...register('url')}
                    />
                    {errors.url && (
                      <p className="text-sm text-destructive">{errors.url.message}</p>
                    )}
                  </div>
                </div>
              </TabsContent>
              <TabsContent value="api_key" className="mt-4">
                <div className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="domain-api">{t('domain')}</Label>
                    <Input
                      id="domain-api"
                      placeholder="example.com"
                      {...register('domain')}
                    />
                    {errors.domain && (
                      <p className="text-sm text-destructive">{errors.domain.message}</p>
                    )}
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="url-api">{t('url')}</Label>
                    <Input
                      id="url-api"
                      placeholder="https://example.com"
                      {...register('url')}
                    />
                    {errors.url && (
                      <p className="text-sm text-destructive">{errors.url.message}</p>
                    )}
                  </div>
                </div>
              </TabsContent>
            </Tabs>
          </div>

          <div className="flex gap-2">
            <Button type="submit" disabled={createSite.isPending} className="flex-1">
              {createSite.isPending ? t('creating') : t('create')}
            </Button>
            <Button
              type="button"
              variant="outline"
              onClick={() => router.back()}
            >
              {t('cancel')}
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
}

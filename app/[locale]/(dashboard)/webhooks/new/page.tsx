'use client';

import { useTranslations } from 'next-intl';
import { useRouter } from 'next/navigation';
import { WebhookForm } from '@/components/webhooks/webhook-form';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Webhook } from 'lucide-react';

export default function NewWebhookPage() {
  const t = useTranslations('webhooks');
  const router = useRouter();

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight flex items-center gap-2">
          <Webhook className="h-6 w-6" />
          {t('createWebhook')}
        </h1>
        <p className="text-muted-foreground mt-1">{t('createDescription')}</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>{t('form.title')}</CardTitle>
          <CardDescription>{t('form.description')}</CardDescription>
        </CardHeader>
        <CardContent>
          <WebhookForm onSuccess={() => router.push('/webhooks')} />
        </CardContent>
      </Card>
    </div>
  );
}

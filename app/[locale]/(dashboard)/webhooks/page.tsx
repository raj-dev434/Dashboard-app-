'use client';

import { useTranslations } from 'next-intl';
import { WebhookList } from '@/components/webhooks/webhook-list';
import { Webhook } from 'lucide-react';

export default function WebhooksPage() {
  const t = useTranslations('webhooks');

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight flex items-center gap-2">
          <Webhook className="h-6 w-6" />
          {t('title')}
        </h1>
        <p className="text-muted-foreground mt-1">{t('description')}</p>
      </div>

      <WebhookList />
    </div>
  );
}

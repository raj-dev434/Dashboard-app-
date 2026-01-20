'use client';

import { useState, useEffect } from 'react';
import { useTranslations } from 'next-intl';
import { useRouter } from 'next/navigation';
import { apiClient, API_ENDPOINTS } from '@/lib/api';
import type { Webhook, CreateWebhookRequest, UpdateWebhookRequest } from '@/lib/api/types';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Switch } from '@/components/ui/switch';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Checkbox } from '@/components/ui/checkbox';
import { Loader2 } from 'lucide-react';
import { useSites } from '@/lib/hooks/use-sites';

interface WebhookFormProps {
  webhookId?: string;
  onSuccess?: () => void;
}

const WEBHOOK_EVENTS = [
  'site.health.changed',
  'insight.generated',
  'report.ready',
  'execution.completed',
  'alert.triggered',
  'post.published',
  'site.connected',
  'site.disconnected',
];

export function WebhookForm({ webhookId, onSuccess }: WebhookFormProps) {
  const t = useTranslations('webhooks.form');
  const router = useRouter();
  const { data: sitesData } = useSites();
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [webhook, setWebhook] = useState<Partial<CreateWebhookRequest>>({
    name: '',
    url: '',
    method: 'POST',
    events: [],
    payload_format: 'json',
  });
  const [selectedEvents, setSelectedEvents] = useState<string[]>([]);

  const sites = sitesData?.data || [];

  useEffect(() => {
    if (webhookId) {
      loadWebhook();
    }
  }, [webhookId]);

  useEffect(() => {
    setWebhook((prev) => ({ ...prev, events: selectedEvents }));
  }, [selectedEvents]);

  const loadWebhook = async () => {
    if (!webhookId) return;
    setLoading(true);
    try {
      const data = await apiClient.get<Webhook>(API_ENDPOINTS.WEBHOOKS.GET(webhookId));
      setWebhook({
        name: data.name,
        url: data.url,
        method: data.method,
        events: data.events,
        secret: data.secret,
        headers: data.headers,
        payload_format: data.payload_format,
        site_id: data.site_id,
      });
      setSelectedEvents(data.events);
    } catch (err) {
      console.error('Failed to load webhook:', err);
      alert(t('loadError'));
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      if (webhookId) {
        await apiClient.put<Webhook>(
          API_ENDPOINTS.WEBHOOKS.UPDATE(webhookId),
          webhook as UpdateWebhookRequest
        );
      } else {
        await apiClient.post<Webhook>(API_ENDPOINTS.WEBHOOKS.CREATE, webhook as CreateWebhookRequest);
      }
      if (onSuccess) {
        onSuccess();
      } else {
        router.push('/webhooks');
      }
    } catch (err) {
      console.error('Failed to save webhook:', err);
      alert(t('saveError'));
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center py-8">
        <Loader2 className="h-6 w-6 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="space-y-2">
        <Label htmlFor="name">{t('name')}</Label>
        <Input
          id="name"
          value={webhook.name}
          onChange={(e) => setWebhook({ ...webhook, name: e.target.value })}
          placeholder={t('namePlaceholder')}
          required
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="url">{t('url')}</Label>
        <Input
          id="url"
          type="url"
          value={webhook.url}
          onChange={(e) => setWebhook({ ...webhook, url: e.target.value })}
          placeholder={t('urlPlaceholder')}
          required
        />
        <p className="text-sm text-muted-foreground">{t('urlHint')}</p>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="method">{t('method')}</Label>
          <Select
            value={webhook.method}
            onValueChange={(value) => setWebhook({ ...webhook, method: value as 'POST' | 'PUT' })}
          >
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="POST">POST</SelectItem>
              <SelectItem value="PUT">PUT</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-2">
          <Label htmlFor="payload_format">{t('payloadFormat')}</Label>
          <Select
            value={webhook.payload_format}
            onValueChange={(value) => setWebhook({ ...webhook, payload_format: value as 'json' | 'xml' })}
          >
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="json">JSON</SelectItem>
              <SelectItem value="xml">XML</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className="space-y-2">
        <Label>{t('events')}</Label>
        <div className="grid gap-2 md:grid-cols-2">
          {WEBHOOK_EVENTS.map((event) => (
            <div key={event} className="flex items-center space-x-2">
              <Checkbox
                id={event}
                checked={selectedEvents.includes(event)}
                onCheckedChange={(checked) => {
                  if (checked) {
                    setSelectedEvents([...selectedEvents, event]);
                  } else {
                    setSelectedEvents(selectedEvents.filter((e) => e !== event));
                  }
                }}
              />
              <Label htmlFor={event} className="text-sm font-normal cursor-pointer">
                {event}
              </Label>
            </div>
          ))}
        </div>
        <p className="text-sm text-muted-foreground">{t('eventsHint')}</p>
      </div>

      {sites.length > 0 && (
        <div className="space-y-2">
          <Label htmlFor="site_id">{t('site')}</Label>
          <Select
            value={webhook.site_id || 'all'}
            onValueChange={(value) => setWebhook({ ...webhook, site_id: value === 'all' ? undefined : value })}
          >
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">{t('allSites')}</SelectItem>
              {sites.map((site) => (
                <SelectItem key={site.id} value={site.id}>
                  {site.domain}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      )}

      <div className="space-y-2">
        <Label htmlFor="secret">{t('secret')}</Label>
        <Input
          id="secret"
          type="password"
          value={webhook.secret || ''}
          onChange={(e) => setWebhook({ ...webhook, secret: e.target.value })}
          placeholder={t('secretPlaceholder')}
        />
        <p className="text-sm text-muted-foreground">{t('secretHint')}</p>
      </div>

      <div className="flex gap-4">
        <Button type="submit" disabled={saving}>
          {saving ? (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              {t('saving')}
            </>
          ) : (
            t('save')
          )}
        </Button>
        <Button type="button" variant="outline" onClick={() => router.push('/webhooks')}>
          {t('cancel')}
        </Button>
      </div>
    </form>
  );
}

'use client';

import { useTranslations } from 'next-intl';
import { useParams, useRouter } from 'next/navigation';
import { useState, useEffect } from 'react';
import { apiClient, API_ENDPOINTS } from '@/lib/api';
import type { Webhook, WebhookTestResponse } from '@/lib/api/types';
import { WebhookForm } from '@/components/webhooks/webhook-form';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Loader2, TestTube, ArrowLeft } from 'lucide-react';

export default function WebhookDetailPage() {
  const t = useTranslations('webhooks');
  const params = useParams();
  const router = useRouter();
  const webhookId = params.id as string;
  const [webhook, setWebhook] = useState<Webhook | null>(null);
  const [loading, setLoading] = useState(true);
  const [testing, setTesting] = useState(false);
  const [testResult, setTestResult] = useState<WebhookTestResponse | null>(null);

  useEffect(() => {
    loadWebhook();
  }, [webhookId]);

  const loadWebhook = async () => {
    setLoading(true);
    try {
      const data = await apiClient.get<Webhook>(API_ENDPOINTS.WEBHOOKS.GET(webhookId));
      setWebhook(data);
    } catch (err) {
      console.error('Failed to load webhook:', err);
      alert(t('loadError'));
    } finally {
      setLoading(false);
    }
  };

  const handleTest = async () => {
    setTesting(true);
    setTestResult(null);
    try {
      const result = await apiClient.post<WebhookTestResponse>(
        API_ENDPOINTS.WEBHOOKS.TEST(webhookId)
      );
      setTestResult(result);
    } catch (err) {
      console.error('Failed to test webhook:', err);
      alert(t('testError'));
    } finally {
      setTesting(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center py-8">
        <Loader2 className="h-6 w-6 animate-spin text-primary" />
      </div>
    );
  }

  if (!webhook) {
    return (
      <div className="text-center py-8">
        <p className="text-muted-foreground">{t('notFound')}</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <Button variant="ghost" onClick={() => router.push('/webhooks')}>
            <ArrowLeft className="mr-2 h-4 w-4" />
            {t('back')}
          </Button>
          <h1 className="text-3xl font-bold tracking-tight mt-4">{webhook.name}</h1>
        </div>
        <div className="flex items-center gap-2">
          <Badge variant={webhook.enabled ? 'default' : 'secondary'}>
            {webhook.enabled ? t('enabled') : t('disabled')}
          </Badge>
          <Button onClick={handleTest} disabled={testing || !webhook.enabled}>
            {testing ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                {t('testing')}
              </>
            ) : (
              <>
                <TestTube className="mr-2 h-4 w-4" />
                {t('test')}
              </>
            )}
          </Button>
        </div>
      </div>

      {testResult && (
        <Card>
          <CardHeader>
            <CardTitle>{t('testResult')}</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <Badge variant={testResult.success ? 'default' : 'destructive'}>
                  {testResult.success ? t('success') : t('failed')}
                </Badge>
                {testResult.status_code && (
                  <span className="text-sm text-muted-foreground">
                    Status: {testResult.status_code}
                  </span>
                )}
                <span className="text-sm text-muted-foreground">
                  Duration: {testResult.duration_ms}ms
                </span>
              </div>
              {testResult.error_message && (
                <p className="text-sm text-destructive">{testResult.error_message}</p>
              )}
              {testResult.response_body && (
                <pre className="text-xs bg-muted p-2 rounded overflow-auto">
                  {testResult.response_body}
                </pre>
              )}
            </div>
          </CardContent>
        </Card>
      )}

      <Card>
        <CardHeader>
          <CardTitle>{t('editWebhook')}</CardTitle>
          <CardDescription>{t('editDescription')}</CardDescription>
        </CardHeader>
        <CardContent>
          <WebhookForm webhookId={webhookId} onSuccess={loadWebhook} />
        </CardContent>
      </Card>
    </div>
  );
}

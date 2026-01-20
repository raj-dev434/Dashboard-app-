'use client';

import { useState } from 'react';
import { useTranslations } from 'next-intl';
import { apiClient, API_ENDPOINTS } from '@/lib/api';
import type { CreateXappletsConnectionRequest } from '@/lib/api/types';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Loader2, CheckCircle2, XCircle, ExternalLink } from 'lucide-react';
import { useRouter } from 'next/navigation';

interface XappletsConnectionWizardProps {
  onComplete?: () => void;
}

export function XappletsConnectionWizard({ onComplete }: XappletsConnectionWizardProps) {
  const t = useTranslations('xapplets.connection');
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [testing, setTesting] = useState(false);
  const [testResult, setTestResult] = useState<'success' | 'error' | null>(null);
  const [formData, setFormData] = useState({
    name: 'Xapplets Connection',
    url: '',
    api_key: '',
  });

  const handleTest = async () => {
    setTesting(true);
    setTestResult(null);
    try {
      await apiClient.post(API_ENDPOINTS.XAPPLETS.CONNECTION.TEST, {
        url: formData.url,
        api_key: formData.api_key || undefined,
      });
      setTestResult('success');
    } catch (err) {
      setTestResult('error');
    } finally {
      setTesting(false);
    }
  };

  const handleConnect = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const request: CreateXappletsConnectionRequest = {
        name: formData.name,
        url: formData.url,
        api_key: formData.api_key || undefined,
      };
      await apiClient.post(API_ENDPOINTS.XAPPLETS.CONNECTION.CREATE, request);
      if (onComplete) {
        onComplete();
      } else {
        router.push('/dashboard/xapplets');
      }
    } catch (err: unknown) {
      const error = err as { message?: string };
      alert(error.message || t('connectError'));
    } finally {
      setLoading(false);
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>{t('title')}</CardTitle>
        <CardDescription>{t('description')}</CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleConnect} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="name">{t('name')}</Label>
            <Input
              id="name"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              placeholder={t('namePlaceholder')}
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="url">{t('url')}</Label>
            <Input
              id="url"
              type="url"
              value={formData.url}
              onChange={(e) => setFormData({ ...formData, url: e.target.value })}
              placeholder={t('urlPlaceholder')}
              required
            />
            <p className="text-sm text-muted-foreground">{t('urlHint')}</p>
          </div>

          <div className="space-y-2">
            <Label htmlFor="api_key">{t('apiKey')}</Label>
            <Input
              id="api_key"
              type="password"
              value={formData.api_key}
              onChange={(e) => setFormData({ ...formData, api_key: e.target.value })}
              placeholder={t('apiKeyPlaceholder')}
            />
            <p className="text-sm text-muted-foreground">{t('apiKeyHint')}</p>
          </div>

          <div className="flex items-center gap-2">
            <Button
              type="button"
              variant="outline"
              onClick={handleTest}
              disabled={testing || !formData.url}
            >
              {testing ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  {t('testing')}
                </>
              ) : (
                t('testConnection')
              )}
            </Button>
            {testResult === 'success' && (
              <div className="flex items-center gap-2 text-green-600">
                <CheckCircle2 className="h-4 w-4" />
                <span className="text-sm">{t('testSuccess')}</span>
              </div>
            )}
            {testResult === 'error' && (
              <div className="flex items-center gap-2 text-destructive">
                <XCircle className="h-4 w-4" />
                <span className="text-sm">{t('testError')}</span>
              </div>
            )}
          </div>

          <div className="flex justify-end gap-2 pt-4">
            <Button type="submit" disabled={loading || !formData.url || testResult !== 'success'}>
              {loading ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  {t('connecting')}
                </>
              ) : (
                t('connect')
              )}
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
}

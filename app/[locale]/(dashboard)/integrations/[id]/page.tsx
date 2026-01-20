'use client';

import { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { apiClient, API_ENDPOINTS } from '@/lib/api';
import type { Integration } from '@/lib/api/types';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { IntegrationStatusBadge } from '@/components/integrations/integration-status-badge';
import { Separator } from '@/components/ui/separator';
import { ArrowLeft, RefreshCw, Trash2 } from 'lucide-react';

export default function IntegrationDetailPage() {
  const params = useParams();
  const router = useRouter();
  const integrationId = params.id as string;
  const [loading, setLoading] = useState(true);
  const [integration, setIntegration] = useState<Integration | null>(null);
  const [statusLoading, setStatusLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    loadIntegration();
  }, [integrationId]);

  const loadIntegration = async () => {
    setLoading(true);
    setError(null);
    try {
      const status = await apiClient.get<Integration>(
        API_ENDPOINTS.INTEGRATIONS.STATUS(integrationId)
      );
      setIntegration(status);
    } catch (err: unknown) {
      const apiError = err as { code?: string; message?: string };
      setError(apiError.message || 'Failed to load integration details.');
    } finally {
      setLoading(false);
    }
  };

  const handleTestConnection = async () => {
    setStatusLoading(true);
    try {
      await apiClient.post(API_ENDPOINTS.INTEGRATIONS.TEST(integrationId));
      await loadIntegration();
      alert('Connection test successful!');
    } catch (err: unknown) {
      const apiError = err as { code?: string; message?: string };
      alert(`Connection test failed: ${apiError.message || 'Unknown error'}`);
    } finally {
      setStatusLoading(false);
    }
  };

  const handleDisconnect = async () => {
    if (!confirm('Are you sure you want to disconnect this integration?')) {
      return;
    }

    try {
      await apiClient.delete(API_ENDPOINTS.INTEGRATIONS.DELETE(integrationId));
      router.push('/dashboard/integrations');
    } catch (err: unknown) {
      const apiError = err as { code?: string; message?: string };
      alert(`Failed to disconnect: ${apiError.message || 'Unknown error'}`);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center py-12">
        <div className="text-center">
          <div className="mb-4 h-8 w-8 animate-spin rounded-full border-4 border-primary border-t-transparent mx-auto" />
          <p className="text-sm text-muted-foreground">Loading integration...</p>
        </div>
      </div>
    );
  }

  if (error || !integration) {
    return (
      <div className="space-y-4">
        <Button variant="outline" onClick={() => router.back()}>
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back
        </Button>
        <Card>
          <CardContent className="py-12 text-center">
            <p className="text-destructive">{error || 'Integration not found'}</p>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Button variant="outline" size="icon" onClick={() => router.back()}>
            <ArrowLeft className="h-4 w-4" />
          </Button>
          <div>
            <h1 className="text-3xl font-bold tracking-tight">{integration.name}</h1>
            <p className="text-muted-foreground">Integration details and settings</p>
          </div>
        </div>
        <IntegrationStatusBadge status={integration.status} />
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Connection Information</CardTitle>
            <CardDescription>Details about this integration connection</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <p className="text-sm font-medium text-muted-foreground">Status</p>
              <p className="text-sm">{integration.status}</p>
            </div>
            {integration.site_domain && (
              <div>
                <p className="text-sm font-medium text-muted-foreground">Connected Site</p>
                <p className="text-sm">{integration.site_domain}</p>
              </div>
            )}
            {integration.connected_at && (
              <div>
                <p className="text-sm font-medium text-muted-foreground">Connected At</p>
                <p className="text-sm">
                  {new Date(integration.connected_at).toLocaleString()}
                </p>
              </div>
            )}
            {integration.last_sync_at && (
              <div>
                <p className="text-sm font-medium text-muted-foreground">Last Sync</p>
                <p className="text-sm">
                  {new Date(integration.last_sync_at).toLocaleString()}
                </p>
              </div>
            )}
            {integration.error_message && (
              <div>
                <p className="text-sm font-medium text-destructive">Error</p>
                <p className="text-sm text-destructive">{integration.error_message}</p>
              </div>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Actions</CardTitle>
            <CardDescription>Manage this integration</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <Button
              className="w-full"
              onClick={handleTestConnection}
              disabled={statusLoading}
            >
              <RefreshCw className={`h-4 w-4 mr-2 ${statusLoading ? 'animate-spin' : ''}`} />
              Test Connection
            </Button>
            <Separator />
            <Button
              variant="destructive"
              className="w-full"
              onClick={handleDisconnect}
            >
              <Trash2 className="h-4 w-4 mr-2" />
              Disconnect Integration
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

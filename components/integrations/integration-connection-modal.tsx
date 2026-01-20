'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { apiClient, API_ENDPOINTS } from '@/lib/api';
import type { AvailableIntegration } from '@/lib/api/types';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { ExternalLink, Key } from 'lucide-react';

interface IntegrationConnectionModalProps {
  integration: AvailableIntegration;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSuccess: () => void;
}

export function IntegrationConnectionModal({
  integration,
  open,
  onOpenChange,
  onSuccess,
}: IntegrationConnectionModalProps) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [connectionMethod, setConnectionMethod] = useState<'oauth' | 'api_key'>(
    integration.type === 'oauth' ? 'oauth' : 'api_key'
  );
  const [apiKey, setApiKey] = useState('');
  const [apiSecret, setApiSecret] = useState('');

  const handleOAuthConnect = async () => {
    setLoading(true);
    setError(null);

    try {
      const response = await apiClient.post<{ oauth_url: string }>(
        API_ENDPOINTS.INTEGRATIONS.CONNECT_OAUTH(integration.id),
        {
          redirect_uri: `${window.location.origin}/dashboard/integrations/callback`,
        }
      );

      // Redirect to OAuth URL
      window.location.href = response.oauth_url;
    } catch (err: unknown) {
      const apiError = err as { code?: string; message?: string };
      setError(apiError.message || 'Failed to initiate OAuth connection.');
      setLoading(false);
    }
  };

  const handleApiKeyConnect = async () => {
    if (!apiKey) {
      setError('API key is required');
      return;
    }

    setLoading(true);
    setError(null);

    try {
      await apiClient.post(API_ENDPOINTS.INTEGRATIONS.CONNECT_API_KEY(integration.id), {
        api_key: apiKey,
        api_secret: apiSecret || undefined,
      });

      onSuccess();
      onOpenChange(false);
    } catch (err: unknown) {
      const apiError = err as { code?: string; message?: string };
      setError(apiError.message || 'Failed to connect integration.');
      setLoading(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[500px]">
        <DialogHeader>
          <DialogTitle>Connect {integration.name}</DialogTitle>
          <DialogDescription>{integration.description}</DialogDescription>
        </DialogHeader>

        <div className="space-y-4 py-4">
          {error && (
            <div className="rounded-md bg-destructive/15 p-3 text-sm text-destructive">
              {error}
            </div>
          )}

          {integration.type === 'oauth' && (
            <div className="space-y-4">
              <div className="rounded-md bg-muted p-4">
                <p className="text-sm text-muted-foreground">
                  You'll be redirected to {integration.name} to authorize access. After
                  authorization, you'll be redirected back to complete the connection.
                </p>
              </div>
            </div>
          )}

          {integration.type === 'api_key' && (
            <Tabs
              value={connectionMethod}
              onValueChange={(v) => setConnectionMethod(v as typeof connectionMethod)}
            >
              <TabsList className="grid w-full grid-cols-2">
                <TabsTrigger value="api_key">
                  <Key className="h-4 w-4 mr-2" />
                  API Key
                </TabsTrigger>
                <TabsTrigger value="oauth" disabled={integration.type !== 'oauth'}>
                  <ExternalLink className="h-4 w-4 mr-2" />
                  OAuth
                </TabsTrigger>
              </TabsList>

              <TabsContent value="api_key" className="space-y-4 mt-4">
                <div className="space-y-2">
                  <Label htmlFor="api_key">API Key</Label>
                  <Input
                    id="api_key"
                    type="password"
                    placeholder="Enter your API key"
                    value={apiKey}
                    onChange={(e) => setApiKey(e.target.value)}
                    disabled={loading}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="api_secret">API Secret (Optional)</Label>
                  <Input
                    id="api_secret"
                    type="password"
                    placeholder="Enter your API secret if required"
                    value={apiSecret}
                    onChange={(e) => setApiSecret(e.target.value)}
                    disabled={loading}
                  />
                </div>
              </TabsContent>
            </Tabs>
          )}
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)} disabled={loading}>
            Cancel
          </Button>
          {integration.type === 'oauth' ? (
            <Button onClick={handleOAuthConnect} disabled={loading}>
              {loading ? 'Connecting...' : 'Connect with OAuth'}
              <ExternalLink className="ml-2 h-4 w-4" />
            </Button>
          ) : (
            <Button onClick={handleApiKeyConnect} disabled={loading || !apiKey}>
              {loading ? 'Connecting...' : 'Connect'}
            </Button>
          )}
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

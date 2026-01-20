'use client';

import { useState, useEffect } from 'react';
import { apiClient, API_ENDPOINTS } from '@/lib/api';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import type { AvailableIntegration } from '@/lib/api/types';
import { CheckCircle2, ExternalLink } from 'lucide-react';

interface IntegrationSetupStepProps {
  onNext: () => void;
  onSkip: () => void;
}

export function IntegrationSetupStep({ onNext, onSkip }: IntegrationSetupStepProps) {
  const [loading, setLoading] = useState(false);
  const [integrations, setIntegrations] = useState<AvailableIntegration[]>([]);
  const [connectedIntegrations, setConnectedIntegrations] = useState<Set<string>>(new Set());

  useEffect(() => {
    loadIntegrations();
  }, []);

  const loadIntegrations = async () => {
    try {
      const data = await apiClient.get<{ data: AvailableIntegration[] }>(
        API_ENDPOINTS.INTEGRATIONS.AVAILABLE
      );
      setIntegrations(data.data || []);
      
      // Mark already connected integrations
      const connected = new Set(
        (data.data || []).filter((i) => i.connected).map((i) => i.id)
      );
      setConnectedIntegrations(connected);
    } catch (err) {
      console.error('Failed to load integrations:', err);
    }
  };

  const handleConnect = async (integrationId: string) => {
    setLoading(true);
    try {
      // Initiate OAuth flow
      const response = await apiClient.post<{ oauth_url: string }>(
        API_ENDPOINTS.INTEGRATIONS.CONNECT_OAUTH(integrationId),
        {
          redirect_uri: `${window.location.origin}/dashboard/integrations/callback`,
        }
      );

      // Redirect to OAuth URL
      window.location.href = response.oauth_url;
    } catch (err: unknown) {
      const error = err as { code?: string; message?: string };
      console.error('Failed to connect integration:', error);
    } finally {
      setLoading(false);
    }
  };

  const recommendedIntegrations = integrations
    .filter((i) => ['google_search_console', 'google_analytics', 'cloudflare'].includes(i.id))
    .slice(0, 3);

  return (
    <div className="space-y-6">
      <div className="text-center space-y-2">
        <h2 className="text-2xl font-bold">Setup Integrations</h2>
        <p className="text-muted-foreground">
          Connect your analytics and SEO tools to get better insights
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Recommended Integrations</CardTitle>
          <CardDescription>
            These integrations will help you get the most out of WestWP
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {recommendedIntegrations.length === 0 ? (
            <p className="text-sm text-muted-foreground">Loading integrations...</p>
          ) : (
            recommendedIntegrations.map((integration) => {
              const isConnected = connectedIntegrations.has(integration.id);

              return (
                <div
                  key={integration.id}
                  className="flex items-center justify-between rounded-lg border p-4"
                >
                  <div className="flex items-center space-x-4">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-muted">
                      {integration.icon ? (
                        <img src={integration.icon} alt={integration.name} className="h-8 w-8" />
                      ) : (
                        <span className="text-lg">{integration.name.charAt(0)}</span>
                      )}
                    </div>
                    <div>
                      <h3 className="font-medium">{integration.name}</h3>
                      <p className="text-sm text-muted-foreground">{integration.description}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    {isConnected ? (
                      <div className="flex items-center gap-2 text-sm text-green-600">
                        <CheckCircle2 className="h-4 w-4" />
                        <span>Connected</span>
                      </div>
                    ) : (
                      <Button
                        size="sm"
                        onClick={() => handleConnect(integration.id)}
                        disabled={loading}
                      >
                        Connect
                        <ExternalLink className="ml-2 h-4 w-4" />
                      </Button>
                    )}
                  </div>
                </div>
              );
            })
          )}
        </CardContent>
      </Card>

      <div className="rounded-md bg-muted p-4">
        <p className="text-sm text-muted-foreground">
          <strong>Note:</strong> You can add more integrations later from the Settings page. These
          recommended integrations will help you get started with better insights and analytics.
        </p>
      </div>

      <div className="flex justify-end gap-2">
        <Button variant="outline" onClick={onSkip} disabled={loading}>
          Skip for now
        </Button>
        <Button onClick={onNext} disabled={loading}>
          Continue
        </Button>
      </div>
    </div>
  );
}

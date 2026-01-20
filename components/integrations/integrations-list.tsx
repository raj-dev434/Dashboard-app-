'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { apiClient, API_ENDPOINTS } from '@/lib/api';
import type { AvailableIntegration, Integration } from '@/lib/api/types';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { CheckCircle2, XCircle, AlertCircle, ExternalLink, Settings } from 'lucide-react';
import { IntegrationConnectionModal } from './integration-connection-modal';
import { IntegrationStatusBadge } from './integration-status-badge';

export function IntegrationsList() {
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const [availableIntegrations, setAvailableIntegrations] = useState<AvailableIntegration[]>([]);
  const [connectedIntegrations, setConnectedIntegrations] = useState<Integration[]>([]);
  const [selectedIntegration, setSelectedIntegration] = useState<AvailableIntegration | null>(null);
  const [connectionModalOpen, setConnectionModalOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<'all' | 'connected' | 'available'>('all');

  useEffect(() => {
    loadIntegrations();
  }, []);

  const loadIntegrations = async () => {
    setLoading(true);
    try {
      const [available, connected] = await Promise.all([
        apiClient.get<{ data: AvailableIntegration[] }>(API_ENDPOINTS.INTEGRATIONS.AVAILABLE),
        apiClient.get<{ data: Integration[] }>(API_ENDPOINTS.INTEGRATIONS.LIST),
      ]);

      setAvailableIntegrations(available.data || []);
      setConnectedIntegrations(connected.data || []);
    } catch (err) {
      console.error('Failed to load integrations:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleConnect = (integration: AvailableIntegration) => {
    setSelectedIntegration(integration);
    setConnectionModalOpen(true);
  };

  const handleDisconnect = async (integrationId: string) => {
    if (!confirm('Are you sure you want to disconnect this integration?')) {
      return;
    }

    try {
      await apiClient.delete(API_ENDPOINTS.INTEGRATIONS.DELETE(integrationId));
      await loadIntegrations();
    } catch (err) {
      console.error('Failed to disconnect integration:', err);
      alert('Failed to disconnect integration. Please try again.');
    }
  };

  const handleTestConnection = async (integrationId: string) => {
    try {
      await apiClient.post(API_ENDPOINTS.INTEGRATIONS.TEST(integrationId));
      alert('Connection test successful!');
    } catch (err) {
      const error = err as { code?: string; message?: string };
      alert(`Connection test failed: ${error.message || 'Unknown error'}`);
    }
  };

  const getIntegrationStatus = (integrationId: string): Integration | null => {
    return connectedIntegrations.find((i) => i.integration_id === integrationId) || null;
  };

  const filteredIntegrations = availableIntegrations.filter((integration) => {
    if (activeTab === 'connected') {
      return integration.connected;
    } else if (activeTab === 'available') {
      return !integration.connected;
    }
    return true;
  });

  if (loading) {
    return (
      <div className="flex items-center justify-center py-12">
        <div className="text-center">
          <div className="mb-4 h-8 w-8 animate-spin rounded-full border-4 border-primary border-t-transparent mx-auto" />
          <p className="text-sm text-muted-foreground">Loading integrations...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <Tabs value={activeTab} onValueChange={(v) => setActiveTab(v as typeof activeTab)}>
        <TabsList>
          <TabsTrigger value="all">All ({availableIntegrations.length})</TabsTrigger>
          <TabsTrigger value="connected">
            Connected ({connectedIntegrations.length})
          </TabsTrigger>
          <TabsTrigger value="available">
            Available ({availableIntegrations.filter((i) => !i.connected).length})
          </TabsTrigger>
        </TabsList>

        <TabsContent value={activeTab} className="mt-6">
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {filteredIntegrations.map((integration) => {
              const connected = getIntegrationStatus(integration.id);
              const isConnected = !!connected;

              return (
                <Card key={integration.id}>
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div className="flex items-center space-x-3">
                        {integration.icon ? (
                          <img
                            src={integration.icon}
                            alt={integration.name}
                            className="h-10 w-10 rounded"
                          />
                        ) : (
                          <div className="flex h-10 w-10 items-center justify-center rounded bg-muted">
                            <span className="text-lg font-medium">
                              {integration.name.charAt(0)}
                            </span>
                          </div>
                        )}
                        <div>
                          <CardTitle className="text-lg">{integration.name}</CardTitle>
                          <CardDescription className="text-xs">
                            {integration.category}
                          </CardDescription>
                        </div>
                      </div>
                      {isConnected && (
                        <IntegrationStatusBadge status={connected.status} />
                      )}
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <p className="text-sm text-muted-foreground">
                      {integration.description}
                    </p>

                    {isConnected && connected.site_domain && (
                      <div className="text-xs text-muted-foreground">
                        Connected to: {connected.site_domain}
                      </div>
                    )}

                    {isConnected && connected.last_sync_at && (
                      <div className="text-xs text-muted-foreground">
                        Last synced: {new Date(connected.last_sync_at).toLocaleDateString()}
                      </div>
                    )}

                    <div className="flex gap-2">
                      {isConnected ? (
                        <>
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => handleTestConnection(connected.id)}
                          >
                            Test Connection
                          </Button>
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => router.push(`/dashboard/integrations/${connected.id}`)}
                          >
                            <Settings className="h-4 w-4 mr-2" />
                            Settings
                          </Button>
                          <Button
                            size="sm"
                            variant="destructive"
                            onClick={() => handleDisconnect(connected.id)}
                          >
                            Disconnect
                          </Button>
                        </>
                      ) : (
                        <Button
                          size="sm"
                          className="w-full"
                          onClick={() => handleConnect(integration)}
                        >
                          Connect
                          <ExternalLink className="ml-2 h-4 w-4" />
                        </Button>
                      )}
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>

          {filteredIntegrations.length === 0 && (
            <div className="text-center py-12">
              <p className="text-muted-foreground">
                {activeTab === 'connected'
                  ? 'No connected integrations'
                  : activeTab === 'available'
                  ? 'No available integrations'
                  : 'No integrations found'}
              </p>
            </div>
          )}
        </TabsContent>
      </Tabs>

      {selectedIntegration && (
        <IntegrationConnectionModal
          integration={selectedIntegration}
          open={connectionModalOpen}
          onOpenChange={setConnectionModalOpen}
          onSuccess={() => {
            setConnectionModalOpen(false);
            loadIntegrations();
          }}
        />
      )}
    </div>
  );
}

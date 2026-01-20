'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { apiClient, API_ENDPOINTS } from '@/lib/api';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Puzzle, Key, Globe, Settings } from 'lucide-react';

const siteConnectionSchema = z.object({
  domain: z.string().min(1, 'Domain is required'),
  url: z.string().url('Invalid URL'),
  connection_method: z.enum(['plugin', 'api_key', 'oauth', 'manual']),
  api_key: z.string().optional(),
  api_secret: z.string().optional(),
  username: z.string().optional(),
  application_password: z.string().optional(),
});

type SiteConnectionInput = z.infer<typeof siteConnectionSchema>;

interface SiteConnectionStepProps {
  onNext: () => void;
  onSkip: () => void;
}

export function SiteConnectionStep({ onNext, onSkip }: SiteConnectionStepProps) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [connectionMethod, setConnectionMethod] = useState<'plugin' | 'api_key' | 'oauth' | 'manual'>('plugin');

  const {
    register,
    handleSubmit,
    formState: { errors },
    setValue,
    watch,
  } = useForm<SiteConnectionInput>({
    resolver: zodResolver(siteConnectionSchema),
    defaultValues: {
      connection_method: 'plugin',
    },
  });

  const onSubmit = async (data: SiteConnectionInput) => {
    setLoading(true);
    setError(null);

    try {
      // Create site
      const site = await apiClient.post(API_ENDPOINTS.SITES.CREATE, {
        domain: data.domain,
        url: data.url,
        connection_method: data.connection_method,
      });

      // If connection method requires credentials, complete connection
      if (data.connection_method === 'plugin' && data.api_key) {
        await apiClient.post(API_ENDPOINTS.SITES.CONNECT(site.id), {
          api_key: data.api_key,
          api_secret: data.api_secret,
        });
      } else if (data.connection_method === 'api_key' && data.username) {
        await apiClient.post(API_ENDPOINTS.SITES.CONNECT(site.id), {
          username: data.username,
          application_password: data.application_password,
        });
      }

      onNext();
    } catch (err: unknown) {
      const apiError = err as { code?: string; message?: string };
      setError(apiError.message || 'Failed to connect site. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="text-center space-y-2">
        <h2 className="text-2xl font-bold">Connect Your First Site</h2>
        <p className="text-muted-foreground">
          Connect your WordPress site to start managing it with WestWP
        </p>
      </div>

      <form onSubmit={handleSubmit(onSubmit)}>
        <Card>
          <CardHeader>
            <CardTitle>Site Information</CardTitle>
            <CardDescription>Enter your WordPress site details</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {error && (
              <div className="rounded-md bg-destructive/15 p-3 text-sm text-destructive">
                {error}
              </div>
            )}

            <div className="space-y-2">
              <Label htmlFor="domain">Domain</Label>
              <Input
                id="domain"
                placeholder="example.com"
                {...register('domain')}
                disabled={loading}
              />
              {errors.domain && (
                <p className="text-sm text-destructive">{errors.domain.message}</p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="url">Site URL</Label>
              <Input
                id="url"
                type="url"
                placeholder="https://example.com"
                {...register('url')}
                disabled={loading}
              />
              {errors.url && (
                <p className="text-sm text-destructive">{errors.url.message}</p>
              )}
            </div>

            <div className="space-y-2">
              <Label>Connection Method</Label>
              <Tabs
                value={connectionMethod}
                onValueChange={(value) => {
                  setConnectionMethod(value as typeof connectionMethod);
                  setValue('connection_method', value as typeof connectionMethod);
                }}
              >
                <TabsList className="grid w-full grid-cols-4">
                  <TabsTrigger value="plugin">
                    <Puzzle className="h-4 w-4 mr-2" />
                    Plugin
                  </TabsTrigger>
                  <TabsTrigger value="api_key">
                    <Key className="h-4 w-4 mr-2" />
                    API Key
                  </TabsTrigger>
                  <TabsTrigger value="oauth">
                    <Globe className="h-4 w-4 mr-2" />
                    OAuth
                  </TabsTrigger>
                  <TabsTrigger value="manual">
                    <Settings className="h-4 w-4 mr-2" />
                    Manual
                  </TabsTrigger>
                </TabsList>

                <TabsContent value="plugin" className="space-y-4 mt-4">
                  <div className="rounded-md bg-muted p-4 space-y-2">
                    <p className="text-sm font-medium">Plugin Connection (Recommended)</p>
                    <ol className="text-sm text-muted-foreground list-decimal list-inside space-y-1">
                      <li>Install the WestWP plugin on your WordPress site</li>
                      <li>Generate an API key from the plugin settings</li>
                      <li>Enter the API key below</li>
                    </ol>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="api_key">API Key</Label>
                    <Input
                      id="api_key"
                      placeholder="Enter API key from plugin"
                      {...register('api_key')}
                      disabled={loading}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="api_secret">API Secret (Optional)</Label>
                    <Input
                      id="api_secret"
                      type="password"
                      placeholder="Enter API secret if required"
                      {...register('api_secret')}
                      disabled={loading}
                    />
                  </div>
                </TabsContent>

                <TabsContent value="api_key" className="space-y-4 mt-4">
                  <div className="rounded-md bg-muted p-4 space-y-2">
                    <p className="text-sm font-medium">REST API Connection</p>
                    <p className="text-sm text-muted-foreground">
                      Use WordPress REST API credentials to connect your site.
                    </p>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="username">Username</Label>
                    <Input
                      id="username"
                      placeholder="WordPress username"
                      {...register('username')}
                      disabled={loading}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="application_password">Application Password</Label>
                    <Input
                      id="application_password"
                      type="password"
                      placeholder="Application password"
                      {...register('application_password')}
                      disabled={loading}
                    />
                    <p className="text-xs text-muted-foreground">
                      Create an application password in WordPress user settings
                    </p>
                  </div>
                </TabsContent>

                <TabsContent value="oauth" className="space-y-4 mt-4">
                  <div className="rounded-md bg-muted p-4">
                    <p className="text-sm font-medium mb-2">OAuth Connection</p>
                    <p className="text-sm text-muted-foreground">
                      OAuth connection will be initiated after you click Connect. You'll be redirected to your hosting provider to authorize access.
                    </p>
                  </div>
                </TabsContent>

                <TabsContent value="manual" className="space-y-4 mt-4">
                  <div className="rounded-md bg-muted p-4">
                    <p className="text-sm font-medium mb-2">Manual Configuration</p>
                    <p className="text-sm text-muted-foreground">
                      Manual configuration allows you to add site details without automatic connection. You can complete the connection later.
                    </p>
                  </div>
                </TabsContent>
              </Tabs>
            </div>
          </CardContent>
        </Card>

        <div className="flex justify-end gap-2 mt-6">
          <Button type="button" variant="outline" onClick={onSkip} disabled={loading}>
            Skip for now
          </Button>
          <Button type="submit" disabled={loading}>
            {loading ? 'Connecting...' : 'Connect Site'}
          </Button>
        </div>
      </form>
    </div>
  );
}

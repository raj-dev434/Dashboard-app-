'use client';

import { useEffect, useState, Suspense } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import { apiClient, API_ENDPOINTS } from '@/lib/api';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { CheckCircle2, XCircle } from 'lucide-react';

function OAuthCallbackContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const [status, setStatus] = useState<'loading' | 'success' | 'error'>('loading');
  const [error, setError] = useState<string | null>(null);
  const code = searchParams.get('code');
  const state = searchParams.get('state');
  const integrationId = searchParams.get('integration_id') || '';

  useEffect(() => {
    if (code && state && integrationId) {
      completeOAuthConnection();
    } else {
      setStatus('error');
      setError('Missing OAuth parameters');
    }
  }, [code, state, integrationId]);

  const completeOAuthConnection = async () => {
    try {
      await apiClient.post(API_ENDPOINTS.INTEGRATIONS.CONNECT_OAUTH_CALLBACK(integrationId), {
        code: code,
        state: state,
      });

      setStatus('success');
      setTimeout(() => {
        router.push('/dashboard/integrations');
      }, 2000);
    } catch (err: unknown) {
      const apiError = err as { code?: string; message?: string };
      setError(apiError.message || 'Failed to complete OAuth connection.');
      setStatus('error');
    }
  };

  if (status === 'loading') {
    return (
      <div className="flex min-h-screen items-center justify-center p-4">
        <Card className="w-full max-w-md">
          <CardHeader>
            <CardTitle>Completing Connection</CardTitle>
            <CardDescription>Please wait while we complete the OAuth connection...</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex justify-center py-4">
              <div className="h-8 w-8 animate-spin rounded-full border-4 border-primary border-t-transparent" />
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  if (status === 'success') {
    return (
      <div className="flex min-h-screen items-center justify-center p-4">
        <Card className="w-full max-w-md">
          <CardHeader>
            <CardTitle>Connection Successful</CardTitle>
            <CardDescription>Your integration has been connected successfully</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex justify-center">
              <CheckCircle2 className="h-16 w-16 text-green-600" />
            </div>
            <p className="text-center text-sm text-muted-foreground">
              Redirecting to integrations page...
            </p>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen items-center justify-center p-4">
      <Card className="w-full max-w-md">
        <CardHeader>
          <CardTitle>Connection Failed</CardTitle>
          <CardDescription>We couldn't complete the OAuth connection</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex justify-center">
            <XCircle className="h-16 w-16 text-destructive" />
          </div>
          {error && (
            <p className="text-center text-sm text-destructive">{error}</p>
          )}
          <Button
            className="w-full"
            onClick={() => router.push('/dashboard/integrations')}
          >
            Back to Integrations
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}

export default function OAuthCallbackPage() {
  return (
    <Suspense fallback={
      <div className="flex min-h-screen items-center justify-center">
        <div className="text-center">
          <div className="mb-4 h-8 w-8 animate-spin rounded-full border-4 border-primary border-t-transparent mx-auto" />
          <p className="text-sm text-muted-foreground">Loading...</p>
        </div>
      </div>
    }>
      <OAuthCallbackContent />
    </Suspense>
  );
}

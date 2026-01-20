'use client';

import { useState, useEffect } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import { apiClient, API_ENDPOINTS } from '@/lib/api';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';

export function VerifyEmailForm() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);
  const token = searchParams.get('token');

  useEffect(() => {
    if (token) {
      verifyEmail(token);
    }
  }, [token]);

  const verifyEmail = async (verificationToken: string) => {
    setLoading(true);
    setError(null);

    try {
      await apiClient.post(API_ENDPOINTS.AUTH.VERIFY_EMAIL, {
        token: verificationToken,
      });
      setSuccess(true);
      setTimeout(() => {
        router.push('/dashboard');
      }, 2000);
    } catch (err: unknown) {
      const error = err as { code?: string; message?: string };
      setError(error.message || 'Failed to verify email. The token may be invalid or expired.');
    } finally {
      setLoading(false);
    }
  };

  const resendVerification = async () => {
    setLoading(true);
    setError(null);

    try {
      await apiClient.post(API_ENDPOINTS.AUTH.RESEND_VERIFICATION);
      setSuccess(true);
    } catch (err: unknown) {
      const error = err as { code?: string; message?: string };
      setError(error.message || 'Failed to resend verification email.');
    } finally {
      setLoading(false);
    }
  };

  if (success && token) {
    return (
      <Card className="w-full max-w-md">
        <CardHeader>
          <CardTitle>Email verified</CardTitle>
          <CardDescription>Your email has been verified successfully</CardDescription>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-muted-foreground">
            Redirecting to dashboard...
          </p>
        </CardContent>
      </Card>
    );
  }

  if (success && !token) {
    return (
      <Card className="w-full max-w-md">
        <CardHeader>
          <CardTitle>Verification email sent</CardTitle>
          <CardDescription>Check your inbox for the verification link</CardDescription>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-muted-foreground">
            We've sent a verification email to your address. Please check your inbox and click the verification link.
          </p>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="w-full max-w-md">
      <CardHeader>
        <CardTitle>Verify your email</CardTitle>
        <CardDescription>
          {token
            ? 'Verifying your email address...'
            : 'Please verify your email address to continue'}
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        {error && (
          <div className="rounded-md bg-destructive/15 p-3 text-sm text-destructive">
            {error}
          </div>
        )}

        {loading && token && (
          <p className="text-sm text-muted-foreground">Verifying...</p>
        )}

        {!token && (
          <p className="text-sm text-muted-foreground">
            We've sent a verification email to your address. Please check your inbox and click the verification link.
            If you didn't receive the email, you can request a new one.
          </p>
        )}
      </CardContent>
      {!token && (
        <CardFooter className="flex flex-col space-y-4">
          <Button
            onClick={resendVerification}
            className="w-full"
            disabled={loading}
          >
            {loading ? 'Sending...' : 'Resend verification email'}
          </Button>
          <div className="text-center text-sm">
            <a href="/auth/login" className="text-primary hover:underline">
              Back to login
            </a>
          </div>
        </CardFooter>
      )}
    </Card>
  );
}

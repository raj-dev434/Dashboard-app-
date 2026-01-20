'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useRouter } from 'next/navigation';
import { apiClient, API_ENDPOINTS } from '@/lib/api';
import { mfaVerifySchema, type MfaVerifyInput } from '@/lib/validations/auth';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';

interface MfaSetupResponse {
  secret: string;
  qr_code: string;
  backup_codes: string[];
}

export function MfaSetupForm() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [step, setStep] = useState<'setup' | 'verify'>('setup');
  const [mfaData, setMfaData] = useState<MfaSetupResponse | null>(null);
  const [backupCodes, setBackupCodes] = useState<string[]>([]);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<MfaVerifyInput>({
    resolver: zodResolver(mfaVerifySchema),
  });

  const enableMfa = async () => {
    setLoading(true);
    setError(null);

    try {
      const response = await apiClient.post<MfaSetupResponse>(API_ENDPOINTS.AUTH.MFA.ENABLE);
      setMfaData(response);
      setStep('verify');
    } catch (err: unknown) {
      const error = err as { code?: string; message?: string };
      setError(error.message || 'Failed to enable MFA. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const verifyMfa = async (data: MfaVerifyInput) => {
    setLoading(true);
    setError(null);

    try {
      const response = await apiClient.post<{ backup_codes: string[] }>(
        API_ENDPOINTS.AUTH.MFA.VERIFY,
        { code: data.code }
      );
      setBackupCodes(response.backup_codes);
      setStep('complete');
    } catch (err: unknown) {
      const error = err as { code?: string; message?: string };
      setError(error.message || 'Invalid code. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  if (step === 'complete') {
    return (
      <Card className="w-full max-w-md">
        <CardHeader>
          <CardTitle>MFA enabled successfully</CardTitle>
          <CardDescription>Two-factor authentication is now active</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="rounded-md bg-muted p-4">
            <p className="text-sm font-medium mb-2">Backup Codes</p>
            <p className="text-xs text-muted-foreground mb-3">
              Save these codes in a safe place. You can use them to access your account if you lose your device.
            </p>
            <div className="space-y-1">
              {backupCodes.map((code, index) => (
                <code key={index} className="block text-sm font-mono bg-background p-2 rounded">
                  {code}
                </code>
              ))}
            </div>
          </div>
        </CardContent>
        <CardFooter>
          <Button className="w-full" onClick={() => router.push('/dashboard')}>
            Continue to dashboard
          </Button>
        </CardFooter>
      </Card>
    );
  }

  if (step === 'verify' && mfaData) {
    return (
      <Card className="w-full max-w-md">
        <CardHeader>
          <CardTitle>Verify MFA setup</CardTitle>
          <CardDescription>Scan the QR code and enter the code from your authenticator app</CardDescription>
        </CardHeader>
        <form onSubmit={handleSubmit(verifyMfa)}>
          <CardContent className="space-y-4">
            {error && (
              <div className="rounded-md bg-destructive/15 p-3 text-sm text-destructive">
                {error}
              </div>
            )}

            <div className="flex justify-center">
              <img
                src={mfaData.qr_code}
                alt="MFA QR Code"
                className="w-48 h-48 border rounded"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="code">Verification Code</Label>
              <Input
                id="code"
                type="text"
                placeholder="000000"
                maxLength={6}
                {...register('code')}
                disabled={loading}
              />
              {errors.code && (
                <p className="text-sm text-destructive">{errors.code.message}</p>
              )}
              <p className="text-xs text-muted-foreground">
                Enter the 6-digit code from your authenticator app
              </p>
            </div>
          </CardContent>
          <CardFooter className="flex flex-col space-y-4">
            <Button type="submit" className="w-full" disabled={loading}>
              {loading ? 'Verifying...' : 'Verify and enable MFA'}
            </Button>
            <Button
              type="button"
              variant="outline"
              className="w-full"
              onClick={() => router.push('/dashboard')}
            >
              Skip for now
            </Button>
          </CardFooter>
        </form>
      </Card>
    );
  }

  return (
    <Card className="w-full max-w-md">
      <CardHeader>
        <CardTitle>Enable Two-Factor Authentication</CardTitle>
        <CardDescription>
          Add an extra layer of security to your account
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        {error && (
          <div className="rounded-md bg-destructive/15 p-3 text-sm text-destructive">
            {error}
          </div>
        )}

        <div className="space-y-2">
          <p className="text-sm text-muted-foreground">
            Two-factor authentication (2FA) adds an extra layer of security to your account.
            You'll need to enter a code from your authenticator app each time you sign in.
          </p>
          <ul className="text-sm text-muted-foreground list-disc list-inside space-y-1">
            <li>Download an authenticator app (Google Authenticator, Authy, etc.)</li>
            <li>Scan the QR code that will be shown</li>
            <li>Enter the verification code to complete setup</li>
          </ul>
        </div>
      </CardContent>
      <CardFooter>
        <Button onClick={enableMfa} className="w-full" disabled={loading}>
          {loading ? 'Setting up...' : 'Enable MFA'}
        </Button>
      </CardFooter>
    </Card>
  );
}

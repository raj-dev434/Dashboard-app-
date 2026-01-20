'use client';

import { useState, useEffect } from 'react';
import { useTranslations } from 'next-intl';
import { useAuth } from '@/lib/hooks/use-auth';
import { apiClient, API_ENDPOINTS } from '@/lib/api';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Loader2, Shield, Smartphone, LogOut } from 'lucide-react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

interface Session {
  id: string;
  device: string;
  ip_address: string;
  last_activity: string;
  created_at: string;
}

export function SecuritySettings() {
  const t = useTranslations('profile.security');
  const { user } = useAuth();
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [sessions, setSessions] = useState<Session[]>([]);
  const [loadingSessions, setLoadingSessions] = useState(true);

  useEffect(() => {
    loadSessions();
  }, []);

  const loadSessions = async () => {
    setLoadingSessions(true);
    try {
      const data = await apiClient.get<{ sessions: Session[] }>(API_ENDPOINTS.AUTH.SESSIONS);
      setSessions(data.sessions || []);
    } catch (err) {
      console.error('Failed to load sessions:', err);
    } finally {
      setLoadingSessions(false);
    }
  };

  const revokeSession = async (sessionId: string) => {
    setLoading(true);
    try {
      await apiClient.delete(`${API_ENDPOINTS.AUTH.SESSIONS}/${sessionId}`);
      await loadSessions();
    } catch (err) {
      console.error('Failed to revoke session:', err);
    } finally {
      setLoading(false);
    }
  };

  const revokeAllSessions = async () => {
    if (!confirm(t('revokeAllConfirm'))) return;

    setLoading(true);
    try {
      await apiClient.post(`${API_ENDPOINTS.AUTH.SESSIONS}/revoke-all`);
      await loadSessions();
      // Redirect to login if current session was revoked
      router.push('/login');
    } catch (err) {
      console.error('Failed to revoke all sessions:', err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* MFA Status */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Shield className="h-5 w-5" />
            {t('mfa.title')}
          </CardTitle>
          <CardDescription>{t('mfa.description')}</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex items-center justify-between">
            <div>
              <p className="font-medium">{t('mfa.status')}</p>
              <p className="text-sm text-muted-foreground">
                {user?.mfa_enabled ? t('mfa.enabled') : t('mfa.disabled')}
              </p>
            </div>
            <Badge variant={user?.mfa_enabled ? 'default' : 'secondary'}>
              {user?.mfa_enabled ? t('mfa.enabled') : t('mfa.disabled')}
            </Badge>
          </div>
          <div className="mt-4">
            <Button asChild variant="outline">
              <Link href="/auth/mfa/setup">
                <Smartphone className="mr-2 h-4 w-4" />
                {user?.mfa_enabled ? t('mfa.manage') : t('mfa.setup')}
              </Link>
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Active Sessions */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <LogOut className="h-5 w-5" />
            {t('sessions.title')}
          </CardTitle>
          <CardDescription>{t('sessions.description')}</CardDescription>
        </CardHeader>
        <CardContent>
          {loadingSessions ? (
            <div className="flex items-center justify-center py-8">
              <Loader2 className="h-6 w-6 animate-spin text-primary" />
            </div>
          ) : sessions.length === 0 ? (
            <p className="text-sm text-muted-foreground">{t('sessions.noSessions')}</p>
          ) : (
            <div className="space-y-4">
              {sessions.map((session) => (
                <div key={session.id} className="flex items-center justify-between rounded-lg border p-4">
                  <div className="flex-1">
                    <p className="font-medium">{session.device}</p>
                    <p className="text-sm text-muted-foreground">
                      {session.ip_address} • {t('sessions.lastActivity')}: {new Date(session.last_activity).toLocaleString()}
                    </p>
                  </div>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => revokeSession(session.id)}
                    disabled={loading}
                  >
                    {t('sessions.revoke')}
                  </Button>
                </div>
              ))}
              <div className="pt-4 border-t">
                <Button
                  variant="destructive"
                  size="sm"
                  onClick={revokeAllSessions}
                  disabled={loading}
                >
                  {t('sessions.revokeAll')}
                </Button>
              </div>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}

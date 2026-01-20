'use client';

import { useState, useEffect } from 'react';
import { useTranslations } from 'next-intl';
import { useRouter } from 'next/navigation';
import { apiClient, API_ENDPOINTS } from '@/lib/api';
import type { Webhook } from '@/lib/api/types';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Switch } from '@/components/ui/switch';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Loader2, Plus, ExternalLink, TestTube, Trash2 } from 'lucide-react';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog';

export function WebhookList() {
  const t = useTranslations('webhooks');
  const router = useRouter();
  const [webhooks, setWebhooks] = useState<Webhook[]>([]);
  const [loading, setLoading] = useState(true);
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);

  useEffect(() => {
    loadWebhooks();
  }, []);

  const loadWebhooks = async () => {
    setLoading(true);
    try {
      const data = await apiClient.get<Webhook[] | { webhooks: Webhook[] }>(
        API_ENDPOINTS.WEBHOOKS.LIST
      );
      const webhooksList = Array.isArray(data) ? data : (data as { webhooks: Webhook[] }).webhooks || [];
      setWebhooks(webhooksList);
    } catch (err) {
      console.error('Failed to load webhooks:', err);
      setWebhooks([]);
    } finally {
      setLoading(false);
    }
  };

  const handleToggle = async (webhook: Webhook) => {
    try {
      const endpoint = webhook.enabled
        ? API_ENDPOINTS.WEBHOOKS.DISABLE(webhook.id)
        : API_ENDPOINTS.WEBHOOKS.ENABLE(webhook.id);
      await apiClient.post(endpoint);
      await loadWebhooks();
    } catch (err) {
      console.error('Failed to toggle webhook:', err);
      alert(t('toggleError'));
    }
  };

  const handleDelete = async () => {
    if (!deletingId) return;
    try {
      await apiClient.delete(API_ENDPOINTS.WEBHOOKS.DELETE(deletingId));
      await loadWebhooks();
      setDeleteDialogOpen(false);
      setDeletingId(null);
    } catch (err) {
      console.error('Failed to delete webhook:', err);
      alert(t('deleteError'));
    }
  };

  if (loading) {
    return (
      <Card>
        <CardContent className="py-8">
          <div className="flex items-center justify-center">
            <Loader2 className="h-6 w-6 animate-spin text-primary" />
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <>
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle>{t('title')}</CardTitle>
              <CardDescription>{t('description')}</CardDescription>
            </div>
            <Button onClick={() => router.push('/webhooks/new')}>
              <Plus className="mr-2 h-4 w-4" />
              {t('createWebhook')}
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          {webhooks.length === 0 ? (
            <div className="py-8 text-center">
              <p className="text-muted-foreground mb-4">{t('noWebhooks')}</p>
              <Button onClick={() => router.push('/webhooks/new')}>
                <Plus className="mr-2 h-4 w-4" />
                {t('createFirstWebhook')}
              </Button>
            </div>
          ) : (
            <div className="rounded-lg border">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>{t('name')}</TableHead>
                    <TableHead>{t('url')}</TableHead>
                    <TableHead>{t('events')}</TableHead>
                    <TableHead>{t('status')}</TableHead>
                    <TableHead>{t('lastTriggered')}</TableHead>
                    <TableHead>{t('actions')}</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {webhooks.map((webhook) => (
                    <TableRow key={webhook.id}>
                      <TableCell className="font-medium">{webhook.name}</TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <span className="text-sm text-muted-foreground truncate max-w-xs">
                            {webhook.url}
                          </span>
                          <a
                            href={webhook.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-primary hover:underline"
                          >
                            <ExternalLink className="h-4 w-4" />
                          </a>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex flex-wrap gap-1">
                          {webhook.events.slice(0, 2).map((event) => (
                            <Badge key={event} variant="outline" className="text-xs">
                              {event}
                            </Badge>
                          ))}
                          {webhook.events.length > 2 && (
                            <Badge variant="outline" className="text-xs">
                              +{webhook.events.length - 2}
                            </Badge>
                          )}
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <Switch
                            checked={webhook.enabled}
                            onCheckedChange={() => handleToggle(webhook)}
                          />
                          <span className="text-sm">
                            {webhook.enabled ? t('enabled') : t('disabled')}
                          </span>
                        </div>
                      </TableCell>
                      <TableCell>
                        {webhook.last_triggered ? (
                          <span className="text-sm text-muted-foreground">
                            {new Date(webhook.last_triggered).toLocaleDateString()}
                          </span>
                        ) : (
                          <span className="text-sm text-muted-foreground">{t('never')}</span>
                        )}
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => router.push(`/webhooks/${webhook.id}`)}
                          >
                            {t('view')}
                          </Button>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => router.push(`/webhooks/${webhook.id}/logs`)}
                          >
                            {t('logs')}
                          </Button>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => {
                              setDeletingId(webhook.id);
                              setDeleteDialogOpen(true);
                            }}
                          >
                            <Trash2 className="h-4 w-4 text-destructive" />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          )}
        </CardContent>
      </Card>

      <AlertDialog open={deleteDialogOpen} onOpenChange={setDeleteDialogOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>{t('deleteConfirmTitle')}</AlertDialogTitle>
            <AlertDialogDescription>{t('deleteConfirmDescription')}</AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>{t('cancel')}</AlertDialogCancel>
            <AlertDialogAction onClick={handleDelete} className="bg-destructive">
              {t('delete')}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
}

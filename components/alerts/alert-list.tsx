'use client';

import { useState, useEffect } from 'react';
import { useTranslations } from 'next-intl';
import { apiClient, API_ENDPOINTS } from '@/lib/api';
import type { Alert } from '@/lib/api/types';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Switch } from '@/components/ui/switch';
import { Loader2, Plus, Search, Filter, AlertCircle, Activity, TrendingUp, Shield } from 'lucide-react';
import Link from 'next/link';

export function AlertList() {
  const t = useTranslations('alerts');
  const [alerts, setAlerts] = useState<Alert[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [typeFilter, setTypeFilter] = useState<string>('all');
  const [severityFilter, setSeverityFilter] = useState<string>('all');
  const [statusFilter, setStatusFilter] = useState<string>('all');

  // Load alerts
  useEffect(() => {
    loadAlerts();
  }, []);

  const loadAlerts = async () => {
    setLoading(true);
    try {
      const data = await apiClient.get<Alert[] | { alerts: Alert[] }>(API_ENDPOINTS.ALERTS.LIST);
      const alertsList = Array.isArray(data) ? data : (data as { alerts: Alert[] }).alerts || [];
      setAlerts(alertsList);
    } catch (err) {
      console.error('Failed to load alerts:', err);
      setAlerts([]);
    } finally {
      setLoading(false);
    }
  };

  const toggleAlert = async (alertId: string, enabled: boolean) => {
    try {
      if (enabled) {
        await apiClient.post(API_ENDPOINTS.ALERTS.ENABLE(alertId));
      } else {
        await apiClient.post(API_ENDPOINTS.ALERTS.DISABLE(alertId));
      }
      setAlerts((prev) => prev.map((a) => (a.id === alertId ? { ...a, enabled } : a)));
    } catch (err) {
      console.error('Failed to toggle alert:', err);
      alert(t('toggleError'));
    }
  };

  const typeIcons = {
    site_health: AlertCircle,
    performance: Activity,
    seo: TrendingUp,
    security: Shield,
  };

  const filteredAlerts = alerts.filter((alert) => {
    if (search && !alert.name.toLowerCase().includes(search.toLowerCase())) return false;
    if (typeFilter !== 'all' && alert.type !== typeFilter) return false;
    if (severityFilter !== 'all' && alert.severity !== severityFilter) return false;
    if (statusFilter !== 'all') {
      if (statusFilter === 'enabled' && !alert.enabled) return false;
      if (statusFilter === 'disabled' && alert.enabled) return false;
    }
    return true;
  });

  if (loading) {
    return (
      <div className="flex items-center justify-center py-12">
        <Loader2 className="h-6 w-6 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold">{t('title')}</h2>
          <p className="text-muted-foreground">{t('description')}</p>
        </div>
        <Button asChild>
          <Link href="/dashboard/alerts/new">
            <Plus className="mr-2 h-4 w-4" />
            {t('createAlert')}
          </Link>
        </Button>
      </div>

      {/* Filters */}
      <div className="flex items-center gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder={t('searchPlaceholder')}
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-9"
          />
        </div>
        <Select value={typeFilter} onValueChange={setTypeFilter}>
          <SelectTrigger className="w-[150px]">
            <Filter className="mr-2 h-4 w-4" />
            <SelectValue placeholder={t('filterType')} />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">{t('allTypes')}</SelectItem>
            <SelectItem value="site_health">{t('types.siteHealth')}</SelectItem>
            <SelectItem value="performance">{t('types.performance')}</SelectItem>
            <SelectItem value="seo">{t('types.seo')}</SelectItem>
            <SelectItem value="security">{t('types.security')}</SelectItem>
          </SelectContent>
        </Select>
        <Select value={severityFilter} onValueChange={setSeverityFilter}>
          <SelectTrigger className="w-[150px]">
            <SelectValue placeholder={t('filterSeverity')} />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">{t('allSeverities')}</SelectItem>
            <SelectItem value="info">{t('severity.info')}</SelectItem>
            <SelectItem value="warning">{t('severity.warning')}</SelectItem>
            <SelectItem value="critical">{t('severity.critical')}</SelectItem>
          </SelectContent>
        </Select>
        <Select value={statusFilter} onValueChange={setStatusFilter}>
          <SelectTrigger className="w-[150px]">
            <SelectValue placeholder={t('filterStatus')} />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">{t('allStatuses')}</SelectItem>
            <SelectItem value="enabled">{t('enabled')}</SelectItem>
            <SelectItem value="disabled">{t('disabled')}</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Alerts Table */}
      {filteredAlerts.length === 0 ? (
        <div className="rounded-lg border p-12 text-center">
          <AlertCircle className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
          <p className="text-muted-foreground">{t('noAlerts')}</p>
          <Button asChild className="mt-4">
            <Link href="/dashboard/alerts/new">
              <Plus className="mr-2 h-4 w-4" />
              {t('createFirstAlert')}
            </Link>
          </Button>
        </div>
      ) : (
        <div className="rounded-lg border">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>{t('name')}</TableHead>
                <TableHead>{t('type')}</TableHead>
                <TableHead>{t('severity')}</TableHead>
                <TableHead>{t('site')}</TableHead>
                <TableHead>{t('triggerCount')}</TableHead>
                <TableHead>{t('lastTriggered')}</TableHead>
                <TableHead>{t('status')}</TableHead>
                <TableHead className="text-right">{t('actions')}</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredAlerts.map((alert) => {
                const Icon = typeIcons[alert.type] || AlertCircle;
                return (
                  <TableRow key={alert.id}>
                    <TableCell className="font-medium">
                      <Link href={`/dashboard/alerts/${alert.id}`} className="hover:underline">
                        {alert.name}
                      </Link>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <Icon className="h-4 w-4 text-muted-foreground" />
                        <span>{t(`types.${alert.type}`)}</span>
                      </div>
                    </TableCell>
                    <TableCell>
                      <Badge
                        variant={
                          alert.severity === 'critical'
                            ? 'destructive'
                            : alert.severity === 'warning'
                            ? 'default'
                            : 'secondary'
                        }
                      >
                        {t(`severity.${alert.severity}`)}
                      </Badge>
                    </TableCell>
                    <TableCell>{alert.site_domain || t('allSites')}</TableCell>
                    <TableCell>{alert.trigger_count}</TableCell>
                    <TableCell>
                      {alert.last_triggered
                        ? new Date(alert.last_triggered).toLocaleDateString()
                        : t('never')}
                    </TableCell>
                    <TableCell>
                      <Switch
                        checked={alert.enabled}
                        onCheckedChange={(checked) => toggleAlert(alert.id, checked)}
                      />
                    </TableCell>
                    <TableCell className="text-right">
                      <Button variant="ghost" size="sm" asChild>
                        <Link href={`/dashboard/alerts/${alert.id}`}>{t('view')}</Link>
                      </Button>
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        </div>
      )}
    </div>
  );
}

'use client';

import { useState, useEffect } from 'react';
import { useTranslations } from 'next-intl';
import { apiClient, API_ENDPOINTS } from '@/lib/api';
import type { BillingOverview } from '@/lib/api/types';
import { PlanComparison } from '@/components/billing/plan-comparison';
import { UsageTracking } from '@/components/billing/usage-tracking';
import { InvoiceList } from '@/components/billing/invoice-list';
import { PaymentMethods } from '@/components/billing/payment-methods';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { CreditCard, FileText, TrendingUp, Settings } from 'lucide-react';
import { Loader2 } from 'lucide-react';

export default function BillingPage() {
  const t = useTranslations('billing');
  const [overview, setOverview] = useState<BillingOverview | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadOverview();
  }, []);

  const loadOverview = async () => {
    setLoading(true);
    try {
      const data = await apiClient.get<BillingOverview>(API_ENDPOINTS.BILLING.OVERVIEW);
      setOverview(data);
    } catch (err) {
      console.error('Failed to load billing overview:', err);
      setOverview(null);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center py-8">
        <Loader2 className="h-6 w-6 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight flex items-center gap-2">
          <CreditCard className="h-6 w-6" />
          {t('title')}
        </h1>
        <p className="text-muted-foreground mt-1">{t('description')}</p>
      </div>

      {overview && (
        <div className="grid gap-4 md:grid-cols-3">
          <Card>
            <CardHeader>
              <CardTitle className="text-sm font-medium">{t('currentPlan')}</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{overview.subscription.plan_name}</div>
              <Badge variant={overview.subscription.status === 'active' ? 'default' : 'secondary'} className="mt-2">
                {t(`status.${overview.subscription.status}`)}
              </Badge>
              {overview.subscription.cancel_at_period_end && (
                <p className="text-sm text-muted-foreground mt-2">
                  {t('cancelsAtPeriodEnd')}
                </p>
              )}
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle className="text-sm font-medium">{t('nextBilling')}</CardTitle>
            </CardHeader>
            <CardContent>
              {overview.upcoming_invoice ? (
                <>
                  <div className="text-2xl font-bold">
                    {new Intl.NumberFormat('en-US', {
                      style: 'currency',
                      currency: overview.upcoming_invoice.currency,
                    }).format(overview.upcoming_invoice.amount / 100)}
                  </div>
                  <p className="text-sm text-muted-foreground mt-2">
                    {t('dueOn')}: {new Date(overview.upcoming_invoice.due_date).toLocaleDateString()}
                  </p>
                </>
              ) : (
                <p className="text-sm text-muted-foreground">{t('noUpcomingInvoice')}</p>
              )}
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle className="text-sm font-medium">{t('periodEnd')}</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">
                {new Date(overview.subscription.current_period_end).toLocaleDateString()}
              </div>
              <p className="text-sm text-muted-foreground mt-2">
                {t('renewsOn')}
              </p>
            </CardContent>
          </Card>
        </div>
      )}

      <Tabs defaultValue="overview" className="space-y-6">
        <TabsList>
          <TabsTrigger value="overview" className="flex items-center gap-2">
            <TrendingUp className="h-4 w-4" />
            {t('tabs.overview')}
          </TabsTrigger>
          <TabsTrigger value="plans" className="flex items-center gap-2">
            <Settings className="h-4 w-4" />
            {t('tabs.plans')}
          </TabsTrigger>
          <TabsTrigger value="usage" className="flex items-center gap-2">
            <TrendingUp className="h-4 w-4" />
            {t('tabs.usage')}
          </TabsTrigger>
          <TabsTrigger value="invoices" className="flex items-center gap-2">
            <FileText className="h-4 w-4" />
            {t('tabs.invoices')}
          </TabsTrigger>
          <TabsTrigger value="payment" className="flex items-center gap-2">
            <CreditCard className="h-4 w-4" />
            {t('tabs.payment')}
          </TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-6">
          <UsageTracking />
          <InvoiceList />
        </TabsContent>

        <TabsContent value="plans" className="space-y-6">
          <PlanComparison />
        </TabsContent>

        <TabsContent value="usage" className="space-y-6">
          <UsageTracking />
        </TabsContent>

        <TabsContent value="invoices" className="space-y-6">
          <InvoiceList />
        </TabsContent>

        <TabsContent value="payment" className="space-y-6">
          <PaymentMethods />
        </TabsContent>
      </Tabs>
    </div>
  );
}

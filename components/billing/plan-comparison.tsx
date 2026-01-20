'use client';

import { useState, useEffect } from 'react';
import { useTranslations } from 'next-intl';
import { useRouter } from 'next/navigation';
import { apiClient, API_ENDPOINTS } from '@/lib/api';
import type { SubscriptionPlan, CurrentSubscription } from '@/lib/api/types';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Check } from 'lucide-react';
import { Loader2 } from 'lucide-react';

export function PlanComparison() {
  const t = useTranslations('billing.plans');
  const router = useRouter();
  const [plans, setPlans] = useState<SubscriptionPlan[]>([]);
  const [currentPlan, setCurrentPlan] = useState<CurrentSubscription | null>(null);
  const [loading, setLoading] = useState(true);
  const [upgrading, setUpgrading] = useState<string | null>(null);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    setLoading(true);
    try {
      const [plansData, currentPlanData] = await Promise.all([
        apiClient.get<SubscriptionPlan[] | { plans: SubscriptionPlan[] }>(API_ENDPOINTS.BILLING.PLANS),
        apiClient.get<CurrentSubscription>(API_ENDPOINTS.BILLING.CURRENT_PLAN).catch(() => null),
      ]);

      const plansList = Array.isArray(plansData) ? plansData : (plansData as { plans: SubscriptionPlan[] }).plans || [];
      setPlans(plansList);
      setCurrentPlan(currentPlanData);
    } catch (err) {
      console.error('Failed to load plans:', err);
      setPlans([]);
    } finally {
      setLoading(false);
    }
  };

  const handleUpgrade = async (planId: string) => {
    setUpgrading(planId);
    try {
      await apiClient.post(API_ENDPOINTS.BILLING.UPGRADE, { plan_id: planId });
      await loadData();
      alert(t('upgradeSuccess'));
    } catch (err) {
      console.error('Failed to upgrade:', err);
      alert(t('upgradeError'));
    } finally {
      setUpgrading(null);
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
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
      {plans.map((plan) => {
        const isCurrentPlan = currentPlan?.plan_id === plan.id;
        const isUpgrading = upgrading === plan.id;

        return (
          <Card key={plan.id} className={plan.popular ? 'border-primary' : ''}>
            {plan.popular && (
              <div className="bg-primary text-primary-foreground text-center py-1 text-sm font-medium">
                {t('popular')}
              </div>
            )}
            <CardHeader>
              <CardTitle>{plan.display_name}</CardTitle>
              <CardDescription>{plan.description}</CardDescription>
              <div className="mt-4">
                <span className="text-3xl font-bold">
                  {new Intl.NumberFormat('en-US', {
                    style: 'currency',
                    currency: plan.currency,
                  }).format(plan.price / 100)}
                </span>
                <span className="text-muted-foreground">/{plan.interval === 'month' ? t('month') : t('year')}</span>
              </div>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2 mb-6">
                {plan.features.map((feature, index) => (
                  <li key={index} className="flex items-start gap-2">
                    <Check className="h-4 w-4 text-green-600 mt-0.5 flex-shrink-0" />
                    <span className="text-sm">{feature}</span>
                  </li>
                ))}
              </ul>
              <div className="space-y-2 mb-4 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">{t('sites')}</span>
                  <span className="font-medium">{plan.limits.sites === -1 ? t('unlimited') : plan.limits.sites}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">{t('aiCredits')}</span>
                  <span className="font-medium">{plan.limits.ai_credits === -1 ? t('unlimited') : plan.limits.ai_credits}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">{t('integrations')}</span>
                  <span className="font-medium">{plan.limits.integrations === -1 ? t('unlimited') : plan.limits.integrations}</span>
                </div>
              </div>
              {isCurrentPlan ? (
                <Button variant="outline" className="w-full" disabled>
                  {t('currentPlan')}
                </Button>
              ) : (
                <Button
                  className="w-full"
                  onClick={() => handleUpgrade(plan.id)}
                  disabled={isUpgrading}
                >
                  {isUpgrading ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      {t('upgrading')}
                    </>
                  ) : (
                    t('upgrade')
                  )}
                </Button>
              )}
            </CardContent>
          </Card>
        );
      })}
    </div>
  );
}

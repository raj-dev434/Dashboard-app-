'use client';

import { useTranslations } from 'next-intl';
import Link from 'next/link';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import {
  Plus,
  FileText,
  Lightbulb,
  Globe,
  Settings,
  Sparkles,
} from 'lucide-react';

export function QuickActions() {
  const t = useTranslations('dashboard');

  const actions = [
    {
      title: t('quickActions.connectSite'),
      description: t('quickActions.connectSiteDesc'),
      icon: Globe,
      href: '/dashboard/sites?action=connect',
      variant: 'default' as const,
    },
    {
      title: t('quickActions.createPost'),
      description: t('quickActions.createPostDesc'),
      icon: FileText,
      href: '/dashboard/content?action=create',
      variant: 'outline' as const,
    },
    {
      title: t('quickActions.generateAIPost'),
      description: t('quickActions.generateAIPostDesc'),
      icon: Sparkles,
      href: '/dashboard/content?action=ai-generate',
      variant: 'outline' as const,
    },
    {
      title: t('quickActions.viewInsights'),
      description: t('quickActions.viewInsightsDesc'),
      icon: Lightbulb,
      href: '/dashboard/insights',
      variant: 'outline' as const,
    },
    {
      title: t('quickActions.settings'),
      description: t('quickActions.settingsDesc'),
      icon: Settings,
      href: '/dashboard/settings',
      variant: 'ghost' as const,
    },
  ];

  return (
    <Card>
      <CardHeader>
        <CardTitle>{t('quickActions')}</CardTitle>
        <CardDescription>{t('quickActionsDesc')}</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="grid gap-3 sm:grid-cols-2">
          {actions.map((action) => {
            const Icon = action.icon;
            return (
              <Button
                key={action.title}
                asChild
                variant={action.variant}
                className="h-auto justify-start p-4"
              >
                <Link href={action.href}>
                  <Icon className="mr-3 h-5 w-5" />
                  <div className="text-left">
                    <div className="font-medium">{action.title}</div>
                    <div className="text-xs text-muted-foreground">
                      {action.description}
                    </div>
                  </div>
                </Link>
              </Button>
            );
          })}
        </div>
      </CardContent>
    </Card>
  );
}

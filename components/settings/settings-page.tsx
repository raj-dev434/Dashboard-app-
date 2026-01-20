'use client';

import { useTranslations } from 'next-intl';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Settings, Globe, Calendar, Mail, Languages, Palette } from 'lucide-react';
import { DomainSettingsForm } from './domain-settings-form';
import { ScheduleSettingsForm } from './schedule-settings-form';
import { EmailPreferencesForm } from './email-preferences-form';
import { LanguagePreferencesForm } from './language-preferences-form';
import { ThemePreferencesForm } from './theme-preferences-form';

export function SettingsPage() {
  const t = useTranslations('settings');

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight flex items-center gap-2">
          <Settings className="h-6 w-6" />
          {t('title')}
        </h1>
        <p className="text-muted-foreground mt-1">{t('description')}</p>
      </div>

      <Tabs defaultValue="domain" className="space-y-6">
        <TabsList className="grid w-full grid-cols-5">
          <TabsTrigger value="domain" className="flex items-center gap-2">
            <Globe className="h-4 w-4" />
            {t('tabs.domain')}
          </TabsTrigger>
          <TabsTrigger value="schedule" className="flex items-center gap-2">
            <Calendar className="h-4 w-4" />
            {t('tabs.schedule')}
          </TabsTrigger>
          <TabsTrigger value="email" className="flex items-center gap-2">
            <Mail className="h-4 w-4" />
            {t('tabs.email')}
          </TabsTrigger>
          <TabsTrigger value="language" className="flex items-center gap-2">
            <Languages className="h-4 w-4" />
            {t('tabs.language')}
          </TabsTrigger>
          <TabsTrigger value="theme" className="flex items-center gap-2">
            <Palette className="h-4 w-4" />
            {t('tabs.theme')}
          </TabsTrigger>
        </TabsList>

        <TabsContent value="domain" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>{t('domain.title')}</CardTitle>
              <CardDescription>{t('domain.description')}</CardDescription>
            </CardHeader>
            <CardContent>
              <DomainSettingsForm />
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="schedule" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>{t('schedule.title')}</CardTitle>
              <CardDescription>{t('schedule.description')}</CardDescription>
            </CardHeader>
            <CardContent>
              <ScheduleSettingsForm />
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="email" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>{t('email.title')}</CardTitle>
              <CardDescription>{t('email.description')}</CardDescription>
            </CardHeader>
            <CardContent>
              <EmailPreferencesForm />
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="language" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>{t('language.title')}</CardTitle>
              <CardDescription>{t('language.description')}</CardDescription>
            </CardHeader>
            <CardContent>
              <LanguagePreferencesForm />
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="theme" className="space-y-6">
          <ThemePreferencesForm />
        </TabsContent>
      </Tabs>
    </div>
  );
}

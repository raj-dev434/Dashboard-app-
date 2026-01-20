import { useTranslations } from 'next-intl';
import { ProfileInformationForm } from '@/components/profile/profile-information-form';
import { PasswordChangeForm } from '@/components/profile/password-change-form';
import { SecuritySettings } from '@/components/profile/security-settings';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { User, Lock, Shield } from 'lucide-react';

export default function ProfilePage() {
  const t = useTranslations('profile');

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight flex items-center gap-2">
          <User className="h-6 w-6" />
          {t('title')}
        </h1>
        <p className="text-muted-foreground mt-1">{t('description')}</p>
      </div>

      <Tabs defaultValue="information" className="space-y-6">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="information" className="flex items-center gap-2">
            <User className="h-4 w-4" />
            {t('tabs.information')}
          </TabsTrigger>
          <TabsTrigger value="security" className="flex items-center gap-2">
            <Shield className="h-4 w-4" />
            {t('tabs.security')}
          </TabsTrigger>
          <TabsTrigger value="password" className="flex items-center gap-2">
            <Lock className="h-4 w-4" />
            {t('tabs.password')}
          </TabsTrigger>
        </TabsList>

        <TabsContent value="information" className="space-y-6">
          <ProfileInformationForm />
        </TabsContent>

        <TabsContent value="security" className="space-y-6">
          <SecuritySettings />
        </TabsContent>

        <TabsContent value="password" className="space-y-6">
          <PasswordChangeForm />
        </TabsContent>
      </Tabs>
    </div>
  );
}

'use client';

import { useState } from 'react';
import { useTranslations } from 'next-intl';
import { usePreviewEmail, useSendTestEmail } from '@/lib/hooks/use-email-preview';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Loader2, Send, Eye } from 'lucide-react';

interface EmailPreviewProps {
  reportId: string;
  template?: 'weekly' | 'monthly' | 'custom';
}

export function EmailPreview({ reportId, template = 'weekly' }: EmailPreviewProps) {
  const t = useTranslations('emails.preview');
  const [emailAddress, setEmailAddress] = useState('');
  const [emailContent, setEmailContent] = useState<{
    subject: string;
    html: string;
    text: string;
  } | null>(null);

  const { mutateAsync: previewEmailMutation, isPending: isPreviewing } = usePreviewEmail();
  const { mutateAsync: sendTestEmail, isPending: isSending } = useSendTestEmail();
  const isLoading = isPreviewing || isSending;

  const handlePreview = async () => {
    if (!emailAddress) return;

    try {
      const data = await previewEmailMutation({
        reportId,
        data: {
          template,
          recipient_email: emailAddress,
        },
      });
      setEmailContent(data);
    } catch (err) {
      console.error('Failed to preview email:', err);
      alert(t('previewError'));
    }
  };

  const handleTestSend = async () => {
    if (!emailAddress) return;

    try {
      await sendTestEmail({
        reportId,
        data: {
          recipient_email: emailAddress,
        },
      });
      alert(t('testSendSuccess'));
    } catch (err) {
      alert(t('testSendError'));
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>{t('title')}</CardTitle>
        <CardDescription>{t('description')}</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="preview-email">{t('emailLabel')}</Label>
          <div className="flex gap-2">
            <Input
              id="preview-email"
              type="email"
              value={emailAddress}
              onChange={(e) => setEmailAddress(e.target.value)}
              placeholder={t('emailPlaceholder')}
            />
            <Button onClick={handlePreview} disabled={isLoading || !emailAddress}>
              {isLoading ? (
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              ) : (
                <Eye className="mr-2 h-4 w-4" />
              )}
              {t('preview')}
            </Button>
            <Button onClick={handleTestSend} disabled={isLoading || !emailAddress} variant="outline">
              <Send className="mr-2 h-4 w-4" />
              {t('testSend')}
            </Button>
          </div>
        </div>

        {emailContent && (
          <Tabs defaultValue="html" className="space-y-4">
            <TabsList>
              <TabsTrigger value="html">{t('tabs.html')}</TabsTrigger>
              <TabsTrigger value="text">{t('tabs.text')}</TabsTrigger>
            </TabsList>

            <TabsContent value="html" className="space-y-2">
              <div>
                <Label className="text-sm font-medium">{t('subject')}</Label>
                <p className="text-sm text-muted-foreground mt-1">{emailContent.subject}</p>
              </div>
              <div>
                <Label className="text-sm font-medium">{t('content')}</Label>
                <div
                  className="mt-2 p-4 border rounded-lg bg-muted/50"
                  dangerouslySetInnerHTML={{ __html: emailContent.html }}
                />
              </div>
            </TabsContent>

            <TabsContent value="text" className="space-y-2">
              <div>
                <Label className="text-sm font-medium">{t('subject')}</Label>
                <p className="text-sm text-muted-foreground mt-1">{emailContent.subject}</p>
              </div>
              <div>
                <Label className="text-sm font-medium">{t('content')}</Label>
                <pre className="mt-2 p-4 border rounded-lg bg-muted/50 text-sm whitespace-pre-wrap">
                  {emailContent.text}
                </pre>
              </div>
            </TabsContent>
          </Tabs>
        )}
      </CardContent>
    </Card>
  );
}

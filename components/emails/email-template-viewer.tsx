'use client';

import { useTranslations } from 'next-intl';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Label } from '@/components/ui/label';

interface EmailTemplateViewerProps {
  templates: Array<{
    id: string;
    name: string;
    type: 'weekly' | 'monthly' | 'custom';
    subject: string;
    preview: string;
  }>;
  selectedTemplate?: string;
  onTemplateChange?: (templateId: string) => void;
}

export function EmailTemplateViewer({
  templates,
  selectedTemplate,
  onTemplateChange,
}: EmailTemplateViewerProps) {
  const t = useTranslations('emails.templates');

  const currentTemplate = templates.find((t) => t.id === selectedTemplate) || templates[0];

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle>{t('title')}</CardTitle>
            <CardDescription>{t('description')}</CardDescription>
          </div>
          <Badge variant="outline">{t(`types.${currentTemplate.type}`)}</Badge>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        {templates.length > 1 && (
          <div className="space-y-2">
            <Label>{t('selectTemplate')}</Label>
            <Select
              value={selectedTemplate || templates[0].id}
              onValueChange={onTemplateChange}
            >
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {templates.map((template) => (
                  <SelectItem key={template.id} value={template.id}>
                    {template.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        )}

        <div className="space-y-4 pt-4 border-t">
          <div>
            <Label className="text-sm font-medium">{t('subject')}</Label>
            <p className="text-sm text-muted-foreground mt-1">{currentTemplate.subject}</p>
          </div>
          <div>
            <Label className="text-sm font-medium">{t('preview')}</Label>
            <div className="mt-2 p-4 border rounded-lg bg-muted/50">
              <div
                className="prose prose-sm max-w-none"
                dangerouslySetInnerHTML={{ __html: currentTemplate.preview }}
              />
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

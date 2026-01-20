'use client';

import { useTranslations } from 'next-intl';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Eye } from 'lucide-react';
import type { PostSEO } from '@/lib/api/types';

interface ContentPreviewProps {
  title: string;
  content: string;
  excerpt?: string;
  seo?: PostSEO;
}

export function ContentPreview({ title, content, excerpt, seo }: ContentPreviewProps) {
  const t = useTranslations('content.preview');

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="flex items-center gap-2">
            <Eye className="h-5 w-5" />
            {t('title')}
          </CardTitle>
          <Badge variant="outline">{t('preview')}</Badge>
        </div>
        <CardDescription>{t('description')}</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* SEO Preview */}
        {seo && (seo.meta_title || seo.meta_description) && (
          <div className="space-y-2">
            <h4 className="text-sm font-medium">{t('seoPreview')}</h4>
            <div className="border rounded p-3 bg-muted/50">
              <div className="text-sm text-blue-600 mb-1">
                {seo.meta_title || title}
              </div>
              <div className="text-xs text-green-700 mb-1">
                {window?.location?.origin || 'https://example.com'}/post-slug
              </div>
              <div className="text-xs text-muted-foreground">
                {seo.meta_description || excerpt || t('noDescription')}
              </div>
            </div>
          </div>
        )}

        {/* Post Preview */}
        <div className="space-y-2">
          <h4 className="text-sm font-medium">{t('postPreview')}</h4>
          <div className="border rounded p-4 bg-background">
            <h1 className="text-2xl font-bold mb-4">{title || t('untitled')}</h1>
            {excerpt && (
              <p className="text-muted-foreground mb-4 italic">{excerpt}</p>
            )}
            <div
              className="prose prose-sm max-w-none"
              dangerouslySetInnerHTML={{ __html: content || t('noContent') }}
            />
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

'use client';

import { useTranslations } from 'next-intl';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { X } from 'lucide-react';
import { useState } from 'react';
import type { PostSEO } from '@/lib/api/types';

interface SEOFieldsProps {
  value: PostSEO;
  onChange: (seo: PostSEO) => void;
}

export function SEOFields({ value, onChange }: SEOFieldsProps) {
  const t = useTranslations('content.seo');
  const [keywordInput, setKeywordInput] = useState('');

  const handleAddKeyword = () => {
    if (keywordInput.trim() && !value.keywords?.includes(keywordInput.trim())) {
      onChange({
        ...value,
        keywords: [...(value.keywords || []), keywordInput.trim()],
      });
      setKeywordInput('');
    }
  };

  const handleRemoveKeyword = (keyword: string) => {
    onChange({
      ...value,
      keywords: value.keywords?.filter((k) => k !== keyword) || [],
    });
  };

  return (
    <div className="space-y-4">
      <div className="space-y-2">
        <Label htmlFor="meta_title">{t('metaTitle')}</Label>
        <Input
          id="meta_title"
          value={value.meta_title || ''}
          onChange={(e) => onChange({ ...value, meta_title: e.target.value })}
          placeholder={t('metaTitlePlaceholder')}
          maxLength={60}
        />
        <p className="text-xs text-muted-foreground">
          {value.meta_title?.length || 0}/60 {t('characters')}
        </p>
      </div>

      <div className="space-y-2">
        <Label htmlFor="meta_description">{t('metaDescription')}</Label>
        <Textarea
          id="meta_description"
          value={value.meta_description || ''}
          onChange={(e) => onChange({ ...value, meta_description: e.target.value })}
          placeholder={t('metaDescriptionPlaceholder')}
          maxLength={160}
          rows={3}
        />
        <p className="text-xs text-muted-foreground">
          {value.meta_description?.length || 0}/160 {t('characters')}
        </p>
      </div>

      <div className="space-y-2">
        <Label htmlFor="keywords">{t('keywords')}</Label>
        <div className="flex gap-2">
          <Input
            id="keywords"
            value={keywordInput}
            onChange={(e) => setKeywordInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter') {
                e.preventDefault();
                handleAddKeyword();
              }
            }}
            placeholder={t('keywordsPlaceholder')}
          />
          <button
            type="button"
            onClick={handleAddKeyword}
            className="px-4 py-2 text-sm border rounded-md hover:bg-accent"
          >
            {t('add')}
          </button>
        </div>
        {value.keywords && value.keywords.length > 0 && (
          <div className="flex flex-wrap gap-2 mt-2">
            {value.keywords.map((keyword) => (
              <Badge key={keyword} variant="secondary" className="flex items-center gap-1">
                {keyword}
                <button
                  type="button"
                  onClick={() => handleRemoveKeyword(keyword)}
                  className="ml-1 hover:bg-destructive/20 rounded-full p-0.5"
                >
                  <X className="h-3 w-3" />
                </button>
              </Badge>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

'use client';

import { useState } from 'react';
import { useTranslations } from 'next-intl';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useRouter } from 'next/navigation';
import { useGenerateAIPost, useAIGenerationStatus, useGeneratedContent } from '@/lib/hooks/use-ai-post';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Switch } from '@/components/ui/switch';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Sparkles, Loader2, CheckCircle2, XCircle, Coins } from 'lucide-react';
import type { GenerateAIPostRequest } from '@/lib/api/types';

const aiPostSchema = z.object({
  topic: z.string().min(1, 'Topic is required'),
  goal: z.enum(['topical_authority', 'seo_optimization', 'engagement']),
  tone: z.enum(['professional', 'casual', 'technical']),
  language: z.enum(['en', 'nl', 'fr']),
  target_keywords: z.string().optional(),
  options: z.object({
    include_headings: z.boolean().default(true),
    include_faqs: z.boolean().default(false),
    include_citations: z.boolean().default(false),
    word_count: z.number().min(500).max(5000).default(1500),
  }).optional(),
});

type AIPostFormData = z.infer<typeof aiPostSchema>;

interface AIPostFormProps {
  siteId: string;
  onSuccess?: (postId: string) => void;
}

export function AIPostForm({ siteId, onSuccess }: AIPostFormProps) {
  const t = useTranslations('content.ai');
  const router = useRouter();
  const [generatedPostId, setGeneratedPostId] = useState<string | null>(null);
  const [creditsUsed, setCreditsUsed] = useState<number>(0);
  const [targetKeywords, setTargetKeywords] = useState<string[]>([]);
  const [keywordInput, setKeywordInput] = useState('');

  const generatePost = useGenerateAIPost();
  const { data: status } = useAIGenerationStatus(generatedPostId || '', !!generatedPostId);
  const { data: generatedContent } = useGeneratedContent(
    generatedPostId || '',
    status?.status === 'completed'
  );

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    formState: { errors },
  } = useForm<AIPostFormData>({
    resolver: zodResolver(aiPostSchema),
    defaultValues: {
      topic: '',
      goal: 'seo_optimization',
      tone: 'professional',
      language: 'en',
      options: {
        include_headings: true,
        include_faqs: false,
        include_citations: false,
        word_count: 1500,
      },
    },
  });

  const goal = watch('goal');
  const tone = watch('tone');
  const language = watch('language');
  const options = watch('options');

  const handleAddKeyword = () => {
    if (keywordInput.trim() && !targetKeywords.includes(keywordInput.trim())) {
      setTargetKeywords([...targetKeywords, keywordInput.trim()]);
      setKeywordInput('');
    }
  };

  const handleRemoveKeyword = (keyword: string) => {
    setTargetKeywords(targetKeywords.filter((k) => k !== keyword));
  };

  const onSubmit = async (data: AIPostFormData) => {
    try {
      const request: GenerateAIPostRequest = {
        topic: data.topic,
        goal: data.goal,
        tone: data.tone,
        language: data.language,
        target_keywords: targetKeywords.length > 0 ? targetKeywords : undefined,
        options: data.options,
      };

      const result = await generatePost.mutateAsync({ siteId, data: request });
      setGeneratedPostId(result.id);
      setCreditsUsed(result.credits_used);

      if (onSuccess) {
        onSuccess(result.id);
      }
    } catch (err) {
      alert(t('error.generate'));
    }
  };

  // If generation is complete, redirect to edit page
  if (generatedContent && status?.status === 'completed') {
    router.push(`/dashboard/content/${generatedPostId}/edit`);
    return null;
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold flex items-center gap-2">
            <Sparkles className="h-6 w-6 text-primary" />
            {t('title')}
          </h2>
          <p className="text-muted-foreground mt-1">{t('description')}</p>
        </div>
        {creditsUsed > 0 && (
          <Badge variant="outline" className="flex items-center gap-1">
            <Coins className="h-4 w-4" />
            {t('creditsUsed', { count: creditsUsed })}
          </Badge>
        )}
      </div>

      {/* Generation Status */}
      {generatedPostId && status && (
        <Card>
          <CardHeader>
            <CardTitle>{t('generationStatus.title')}</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {status.status === 'generating' && (
              <>
                <div className="flex items-center gap-3">
                  <Loader2 className="h-5 w-5 animate-spin text-primary" />
                  <div className="flex-1">
                    <p className="text-sm font-medium">{t('generationStatus.generating')}</p>
                    <Progress value={status.progress} className="mt-2" />
                    <p className="text-xs text-muted-foreground mt-1">
                      {status.progress}% {t('generationStatus.complete')}
                    </p>
                  </div>
                </div>
                {status.estimated_completion && (
                  <p className="text-xs text-muted-foreground">
                    {t('generationStatus.estimatedCompletion')}:{' '}
                    {new Date(status.estimated_completion).toLocaleTimeString()}
                  </p>
                )}
              </>
            )}
            {status.status === 'completed' && (
              <div className="flex items-center gap-3 text-green-600">
                <CheckCircle2 className="h-5 w-5" />
                <p className="text-sm font-medium">{t('generationStatus.completed')}</p>
              </div>
            )}
            {status.status === 'failed' && (
              <div className="flex items-center gap-3 text-destructive">
                <XCircle className="h-5 w-5" />
                <div>
                  <p className="text-sm font-medium">{t('generationStatus.failed')}</p>
                  {status.error && (
                    <p className="text-xs text-muted-foreground mt-1">{status.error}</p>
                  )}
                </div>
              </div>
            )}
          </CardContent>
        </Card>
      )}

      {/* Generation Form */}
      {(!generatedPostId || status?.status === 'failed') && (
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
          <div className="grid gap-6 lg:grid-cols-3">
            {/* Main Form */}
            <div className="lg:col-span-2 space-y-6">
              {/* Topic */}
              <Card>
                <CardHeader>
                  <CardTitle>{t('topic.title')}</CardTitle>
                  <CardDescription>{t('topic.description')}</CardDescription>
                </CardHeader>
                <CardContent>
                  <Textarea
                    {...register('topic')}
                    placeholder={t('topic.placeholder')}
                    rows={4}
                  />
                  {errors.topic && (
                    <p className="text-sm text-destructive mt-1">{errors.topic.message}</p>
                  )}
                </CardContent>
              </Card>

              {/* Goal and Tone */}
              <div className="grid gap-4 md:grid-cols-2">
                <Card>
                  <CardHeader>
                    <CardTitle>{t('goal.title')}</CardTitle>
                    <CardDescription>{t('goal.description')}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <Select value={goal} onValueChange={(v) => setValue('goal', v as any)}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="topical_authority">{t('goal.topicalAuthority')}</SelectItem>
                        <SelectItem value="seo_optimization">{t('goal.seoOptimization')}</SelectItem>
                        <SelectItem value="engagement">{t('goal.engagement')}</SelectItem>
                      </SelectContent>
                    </Select>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>{t('tone.title')}</CardTitle>
                    <CardDescription>{t('tone.description')}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <Select value={tone} onValueChange={(v) => setValue('tone', v as any)}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="professional">{t('tone.professional')}</SelectItem>
                        <SelectItem value="casual">{t('tone.casual')}</SelectItem>
                        <SelectItem value="technical">{t('tone.technical')}</SelectItem>
                      </SelectContent>
                    </Select>
                  </CardContent>
                </Card>
              </div>

              {/* Target Keywords */}
              <Card>
                <CardHeader>
                  <CardTitle>{t('keywords.title')}</CardTitle>
                  <CardDescription>{t('keywords.description')}</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex gap-2">
                    <Input
                      value={keywordInput}
                      onChange={(e) => setKeywordInput(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter') {
                          e.preventDefault();
                          handleAddKeyword();
                        }
                      }}
                      placeholder={t('keywords.placeholder')}
                    />
                    <Button type="button" variant="outline" onClick={handleAddKeyword}>
                      {t('keywords.add')}
                    </Button>
                  </div>
                  {targetKeywords.length > 0 && (
                    <div className="flex flex-wrap gap-2">
                      {targetKeywords.map((keyword) => (
                        <Badge key={keyword} variant="secondary" className="flex items-center gap-1">
                          {keyword}
                          <button
                            type="button"
                            onClick={() => handleRemoveKeyword(keyword)}
                            className="ml-1 hover:bg-destructive/20 rounded-full p-0.5"
                          >
                            <XCircle className="h-3 w-3" />
                          </button>
                        </Badge>
                      ))}
                    </div>
                  )}
                </CardContent>
              </Card>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Language */}
              <Card>
                <CardHeader>
                  <CardTitle>{t('language.title')}</CardTitle>
                </CardHeader>
                <CardContent>
                  <Select value={language} onValueChange={(v) => setValue('language', v as any)}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="en">English</SelectItem>
                      <SelectItem value="nl">Nederlands</SelectItem>
                      <SelectItem value="fr">Français</SelectItem>
                    </SelectContent>
                  </Select>
                </CardContent>
              </Card>

              {/* Advanced Options */}
              <Card>
                <CardHeader>
                  <CardTitle>{t('advanced.title')}</CardTitle>
                  <CardDescription>{t('advanced.description')}</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center justify-between">
                    <Label htmlFor="include_headings">{t('advanced.includeHeadings')}</Label>
                    <Switch
                      id="include_headings"
                      checked={options?.include_headings ?? true}
                      onCheckedChange={(checked) =>
                        setValue('options.include_headings', checked)
                      }
                    />
                  </div>
                  <div className="flex items-center justify-between">
                    <Label htmlFor="include_faqs">{t('advanced.includeFaqs')}</Label>
                    <Switch
                      id="include_faqs"
                      checked={options?.include_faqs ?? false}
                      onCheckedChange={(checked) => setValue('options.include_faqs', checked)}
                    />
                  </div>
                  <div className="flex items-center justify-between">
                    <Label htmlFor="include_citations">{t('advanced.includeCitations')}</Label>
                    <Switch
                      id="include_citations"
                      checked={options?.include_citations ?? false}
                      onCheckedChange={(checked) => setValue('options.include_citations', checked)}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="word_count">{t('advanced.wordCount')}</Label>
                    <Input
                      id="word_count"
                      type="number"
                      min={500}
                      max={5000}
                      value={options?.word_count || 1500}
                      onChange={(e) =>
                        setValue('options.word_count', parseInt(e.target.value) || 1500)
                      }
                    />
                    <p className="text-xs text-muted-foreground">
                      {t('advanced.wordCountHint')}
                    </p>
                  </div>
                </CardContent>
              </Card>

              {/* Credit Info */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Coins className="h-5 w-5" />
                    {t('credits.title')}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">{t('credits.description')}</p>
                  <p className="text-2xl font-bold mt-2">{t('credits.estimated', { count: 1 })}</p>
                </CardContent>
              </Card>
            </div>
          </div>

          <div className="flex justify-end gap-2">
            <Button
              type="button"
              variant="outline"
              onClick={() => router.back()}
            >
              {t('cancel')}
            </Button>
            <Button type="submit" disabled={generatePost.isPending}>
              {generatePost.isPending ? (
                <>
                  <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                  {t('generating')}
                </>
              ) : (
                <>
                  <Sparkles className="h-4 w-4 mr-2" />
                  {t('generate')}
                </>
              )}
            </Button>
          </div>
        </form>
      )}
    </div>
  );
}

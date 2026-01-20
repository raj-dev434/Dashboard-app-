'use client';

import { useState } from 'react';
import { useTranslations } from 'next-intl';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useCreatePost } from '@/lib/hooks/use-posts';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { RichTextEditor } from './rich-text-editor';
import { SEOFields } from './seo-fields';
import { ContentPreview } from './content-preview';
import { SchedulingUI } from './scheduling-ui';
import { Save, Eye, Send } from 'lucide-react';
import type { PostSEO } from '@/lib/api/types';

const postSchema = z.object({
  title: z.string().min(1, 'Title is required'),
  content: z.string().min(1, 'Content is required'),
  excerpt: z.string().optional(),
  seo: z.object({
    meta_title: z.string().optional(),
    meta_description: z.string().optional(),
    keywords: z.array(z.string()).optional(),
  }).optional(),
  status: z.enum(['draft', 'publish']),
  categories: z.array(z.string()).optional(),
  tags: z.array(z.string()).optional(),
  featured_image_url: z.string().url().optional().or(z.literal('')),
  scheduled_at: z.string().optional().nullable(),
});

type PostFormData = z.infer<typeof postSchema>;

interface PostFormProps {
  siteId: string;
  onSuccess?: () => void;
}

export function PostForm({ siteId, onSuccess }: PostFormProps) {
  const t = useTranslations('content');
  const createPost = useCreatePost();
  const [previewMode, setPreviewMode] = useState(false);
  const [seo, setSeo] = useState<PostSEO>({
    meta_title: '',
    meta_description: '',
    keywords: [],
  });

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    formState: { errors },
  } = useForm<PostFormData>({
    resolver: zodResolver(postSchema),
    defaultValues: {
      title: '',
      content: '',
      excerpt: '',
      status: 'draft',
      scheduled_at: null,
    },
  });

  const title = watch('title');
  const content = watch('content');
  const excerpt = watch('excerpt');
  const scheduledAt = watch('scheduled_at');

  const onSubmit = async (data: PostFormData) => {
    try {
      await createPost.mutateAsync({
        siteId,
        data: {
          ...data,
          seo: Object.keys(seo).length > 0 ? seo : undefined,
          scheduled_at: data.scheduled_at || undefined,
        },
      });
      if (onSuccess) onSuccess();
    } catch (err) {
      alert(t('error.create'));
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold">{t('createPost')}</h2>
        <div className="flex gap-2">
          <Button
            type="button"
            variant="outline"
            onClick={() => setPreviewMode(!previewMode)}
          >
            <Eye className="h-4 w-4 mr-2" />
            {previewMode ? t('edit') : t('preview')}
          </Button>
          <Button
            type="submit"
            variant="outline"
            disabled={createPost.isPending}
            onClick={() => setValue('status', 'draft')}
          >
            <Save className="h-4 w-4 mr-2" />
            {createPost.isPending ? t('saving') : t('saveDraft')}
          </Button>
          <Button
            type="submit"
            disabled={createPost.isPending}
            onClick={() => setValue('status', 'publish')}
          >
            <Send className="h-4 w-4 mr-2" />
            {createPost.isPending ? t('publishing') : t('publish')}
          </Button>
        </div>
      </div>

      {previewMode ? (
        <ContentPreview
          title={title}
          content={content}
          excerpt={excerpt}
          seo={seo}
        />
      ) : (
        <div className="grid gap-6 lg:grid-cols-3">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Title */}
            <Card>
              <CardHeader>
                <CardTitle>{t('title')}</CardTitle>
              </CardHeader>
              <CardContent>
                <Input
                  {...register('title')}
                  placeholder={t('titlePlaceholder')}
                  className="text-lg"
                />
                {errors.title && (
                  <p className="text-sm text-destructive mt-1">{errors.title.message}</p>
                )}
              </CardContent>
            </Card>

            {/* Content Editor */}
            <Card>
              <CardHeader>
                <CardTitle>{t('content')}</CardTitle>
                <CardDescription>{t('contentDescription')}</CardDescription>
              </CardHeader>
              <CardContent>
                <RichTextEditor
                  content={content}
                  onChange={(html) => setValue('content', html)}
                />
                {errors.content && (
                  <p className="text-sm text-destructive mt-1">{errors.content.message}</p>
                )}
              </CardContent>
            </Card>

            {/* Excerpt */}
            <Card>
              <CardHeader>
                <CardTitle>{t('excerpt')}</CardTitle>
                <CardDescription>{t('excerptDescription')}</CardDescription>
              </CardHeader>
              <CardContent>
                <Textarea
                  {...register('excerpt')}
                  placeholder={t('excerptPlaceholder')}
                  rows={3}
                />
              </CardContent>
            </Card>

            {/* SEO Fields */}
            <Card>
              <CardHeader>
                <CardTitle>{t('seo.title')}</CardTitle>
                <CardDescription>{t('seo.description')}</CardDescription>
              </CardHeader>
              <CardContent>
                <SEOFields value={seo} onChange={setSeo} />
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Publish Settings */}
            <Card>
              <CardHeader>
                <CardTitle>{t('publish.title')}</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <SchedulingUI
                  scheduledAt={scheduledAt}
                  onScheduledAtChange={(value) => setValue('scheduled_at', value)}
                />
              </CardContent>
            </Card>

            {/* Featured Image */}
            <Card>
              <CardHeader>
                <CardTitle>{t('featuredImage')}</CardTitle>
              </CardHeader>
              <CardContent>
                <Input
                  {...register('featured_image_url')}
                  type="url"
                  placeholder="https://example.com/image.jpg"
                />
              </CardContent>
            </Card>
          </div>
        </div>
      )}
    </form>
  );
}

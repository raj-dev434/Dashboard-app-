'use client';

import { useSearchParams, useRouter } from 'next/navigation';
import { AIPostForm } from '@/components/content/ai-post-form';
import { useSites } from '@/lib/hooks/use-sites';
import { Card, CardContent } from '@/components/ui/card';
import { Loader2 } from 'lucide-react';

export default function AIGeneratePostPage() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const siteId = searchParams.get('site_id') || '';

  const { data: sitesData, isLoading } = useSites();
  const sites = sitesData?.data || [];

  // If no site_id provided and we have sites, redirect to first site
  if (!siteId && sites.length > 0 && !isLoading) {
    router.replace(`/dashboard/content/ai-generate?site_id=${sites[0].id}`);
    return null;
  }

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-12">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  if (!siteId) {
    return (
      <Card>
        <CardContent className="py-12 text-center">
          <p className="text-muted-foreground">Please select a site to generate a post.</p>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="container max-w-7xl py-6">
      <AIPostForm
        siteId={siteId}
        onSuccess={(postId) => {
          // Will be handled by the form's redirect logic
        }}
      />
    </div>
  );
}

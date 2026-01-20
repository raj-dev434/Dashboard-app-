'use client';

import { useState } from 'react';
import { useTranslations } from 'next-intl';
import { useCampaignPosts, useBatchApproveCampaignPosts } from '@/lib/hooks/use-campaigns';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Loader2, CheckCircle2 } from 'lucide-react';

interface BatchApprovalUIProps {
  campaignId: string;
}

export function BatchApprovalUI({ campaignId }: BatchApprovalUIProps) {
  const t = useTranslations('campaigns.approval');
  const { data: postsData, isLoading } = useCampaignPosts(campaignId, { status: 'generated' });
  const batchApprove = useBatchApproveCampaignPosts();
  const [selectedPosts, setSelectedPosts] = useState<string[]>([]);

  const handleTogglePost = (postId: string) => {
    setSelectedPosts((prev) =>
      prev.includes(postId) ? prev.filter((id) => id !== postId) : [...prev, postId]
    );
  };

  const handleSelectAll = () => {
    if (selectedPosts.length === postsData?.data?.length) {
      setSelectedPosts([]);
    } else {
      setSelectedPosts(postsData?.data?.map((post) => post.id) || []);
    }
  };

  const handleBatchApprove = async () => {
    if (selectedPosts.length === 0) return;

    try {
      await batchApprove.mutateAsync({ campaignId, postIds: selectedPosts });
      setSelectedPosts([]);
      alert(t('success'));
    } catch (err) {
      alert(t('error'));
    }
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-8">
        <Loader2 className="h-6 w-6 animate-spin text-primary" />
      </div>
    );
  }

  const posts = postsData?.data || [];
  const allSelected = posts.length > 0 && selectedPosts.length === posts.length;

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle>{t('title')}</CardTitle>
            <CardDescription>{t('description')}</CardDescription>
          </div>
          {posts.length > 0 && (
            <Button
              variant="outline"
              size="sm"
              onClick={handleSelectAll}
              disabled={batchApprove.isPending}
            >
              {allSelected ? t('deselectAll') : t('selectAll')}
            </Button>
          )}
        </div>
      </CardHeader>
      <CardContent>
        {posts.length === 0 ? (
          <div className="text-center py-8 text-muted-foreground">
            <CheckCircle2 className="h-12 w-12 mx-auto mb-2 opacity-50" />
            <p>{t('noPosts')}</p>
          </div>
        ) : (
          <div className="space-y-4">
            <div className="space-y-2">
              {posts.map((post) => (
                <div
                  key={post.id}
                  className="flex items-center space-x-3 p-3 border rounded-lg hover:bg-accent/50"
                >
                  <Checkbox
                    checked={selectedPosts.includes(post.id)}
                    onCheckedChange={() => handleTogglePost(post.id)}
                  />
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <span className="font-medium">{post.title}</span>
                      <Badge variant="secondary">{post.keyword}</Badge>
                    </div>
                    <p className="text-xs text-muted-foreground mt-1">
                      {t('generatedAt')}: {new Date(post.generated_at).toLocaleString()}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {selectedPosts.length > 0 && (
              <div className="flex items-center justify-between pt-4 border-t">
                <span className="text-sm text-muted-foreground">
                  {t('selected', { count: selectedPosts.length })}
                </span>
                <Button
                  onClick={handleBatchApprove}
                  disabled={batchApprove.isPending}
                >
                  {batchApprove.isPending ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      {t('approving')}
                    </>
                  ) : (
                    t('approveSelected')
                  )}
                </Button>
              </div>
            )}
          </div>
        )}
      </CardContent>
    </Card>
  );
}

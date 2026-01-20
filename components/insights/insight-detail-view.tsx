'use client';

import { useState } from 'react';
import { useTranslations } from 'next-intl';
import { useRouter } from 'next/navigation';
import { useInsight, useApproveInsight, useRejectInsight, useUpdateInsightNotes } from '@/lib/hooks/use-insights';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import {
  ArrowLeft,
  CheckCircle2,
  XCircle,
  ExternalLink,
  Lightbulb,
  FileText,
  TrendingUp,
  Link as LinkIcon,
} from 'lucide-react';
import { InsightPriorityBadge } from './insight-priority-badge';
import { InsightStatusBadge } from './insight-status-badge';
import { formatDistanceToNow } from 'date-fns';
import type { Insight } from '@/lib/api/types';

interface InsightDetailViewProps {
  insightId: string;
}

export function InsightDetailView({ insightId }: InsightDetailViewProps) {
  const t = useTranslations('insights');
  const router = useRouter();
  const [showApproveDialog, setShowApproveDialog] = useState(false);
  const [showRejectDialog, setShowRejectDialog] = useState(false);
  const [approveNotes, setApproveNotes] = useState('');
  const [rejectReason, setRejectReason] = useState('');
  const [notes, setNotes] = useState('');

  const { data: insight, isLoading, error } = useInsight(insightId);
  const approveInsight = useApproveInsight();
  const rejectInsight = useRejectInsight();
  const updateNotes = useUpdateInsightNotes();

  const handleApprove = async () => {
    try {
      await approveInsight.mutateAsync({
        insightId,
        data: { notes: approveNotes || undefined },
      });
      setShowApproveDialog(false);
      setApproveNotes('');
    } catch (err) {
      alert(t('error.approve'));
    }
  };

  const handleReject = async () => {
    try {
      await rejectInsight.mutateAsync({
        insightId,
        data: { reason: rejectReason || undefined },
      });
      setShowRejectDialog(false);
      setRejectReason('');
    } catch (err) {
      alert(t('error.reject'));
    }
  };

  const handleSaveNotes = async () => {
    try {
      await updateNotes.mutateAsync({ insightId, notes });
      alert(t('notes.saved'));
    } catch (err) {
      alert(t('error.saveNotes'));
    }
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-12">
        <div className="text-center">
          <div className="mb-4 h-8 w-8 animate-spin rounded-full border-4 border-primary border-t-transparent mx-auto" />
          <p className="text-sm text-muted-foreground">{t('loading')}</p>
        </div>
      </div>
    );
  }

  if (error || !insight) {
    return (
      <div className="space-y-4">
        <Button variant="outline" onClick={() => router.back()}>
          <ArrowLeft className="h-4 w-4 mr-2" />
          {t('back')}
        </Button>
        <Card>
          <CardContent className="py-12 text-center">
            <p className="text-destructive">{error ? t('error.loading') : t('notFound')}</p>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Button variant="outline" size="icon" onClick={() => router.back()}>
            <ArrowLeft className="h-4 w-4" />
          </Button>
          <div>
            <div className="flex items-center gap-3">
              <h1 className="text-3xl font-bold tracking-tight flex items-center gap-2">
                <Lightbulb className="h-6 w-6 text-yellow-600" />
                {insight.title}
              </h1>
              <InsightPriorityBadge priority={insight.priority} />
              <InsightStatusBadge status={insight.status} />
            </div>
            <p className="text-muted-foreground mt-1">{insight.description}</p>
          </div>
        </div>
        {insight.status === 'pending' && (
          <div className="flex gap-2">
            <Button
              variant="default"
              onClick={() => setShowApproveDialog(true)}
              disabled={approveInsight.isPending}
            >
              <CheckCircle2 className="h-4 w-4 mr-2" />
              {t('approve')}
            </Button>
            <Button
              variant="outline"
              onClick={() => setShowRejectDialog(true)}
              disabled={rejectInsight.isPending}
            >
              <XCircle className="h-4 w-4 mr-2" />
              {t('reject')}
            </Button>
          </div>
        )}
      </div>

      {/* Main Content */}
      <div className="grid gap-6 md:grid-cols-2">
        {/* Insight Information */}
        <Card>
          <CardHeader>
            <CardTitle>{t('details.title')}</CardTitle>
            <CardDescription>{t('details.description')}</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <p className="text-sm font-medium text-muted-foreground">{t('details.category')}</p>
              <p className="text-sm capitalize">{insight.category.replace('_', ' ')}</p>
            </div>
            {insight.site_domain && (
              <div>
                <p className="text-sm font-medium text-muted-foreground">{t('details.site')}</p>
                <p className="text-sm">{insight.site_domain}</p>
              </div>
            )}
            <div>
              <p className="text-sm font-medium text-muted-foreground">{t('details.createdAt')}</p>
              <p className="text-sm">{new Date(insight.created_at).toLocaleString()}</p>
            </div>
            {insight.updated_at && (
              <div>
                <p className="text-sm font-medium text-muted-foreground">{t('details.updatedAt')}</p>
                <p className="text-sm">{new Date(insight.updated_at).toLocaleString()}</p>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Evidence */}
        {insight.evidence && (
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <TrendingUp className="h-5 w-5" />
                {t('evidence.title')}
              </CardTitle>
              <CardDescription>{t('evidence.description')}</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {insight.evidence.keywords && insight.evidence.keywords.length > 0 && (
                <div>
                  <p className="text-sm font-medium text-muted-foreground mb-2">{t('evidence.keywords')}</p>
                  <div className="flex flex-wrap gap-2">
                    {insight.evidence.keywords.map((keyword) => (
                      <Badge key={keyword} variant="secondary">
                        {keyword}
                      </Badge>
                    ))}
                  </div>
                </div>
              )}
              {insight.evidence.search_volume && (
                <div>
                  <p className="text-sm font-medium text-muted-foreground">{t('evidence.searchVolume')}</p>
                  <p className="text-sm font-medium">{insight.evidence.search_volume.toLocaleString()}</p>
                </div>
              )}
              {insight.evidence.competition && (
                <div>
                  <p className="text-sm font-medium text-muted-foreground">{t('evidence.competition')}</p>
                  <p className="text-sm capitalize">{insight.evidence.competition}</p>
                </div>
              )}
              {insight.evidence.current_ranking !== null && insight.evidence.current_ranking !== undefined && (
                <div>
                  <p className="text-sm font-medium text-muted-foreground">{t('evidence.currentRanking')}</p>
                  <p className="text-sm">#{insight.evidence.current_ranking}</p>
                </div>
              )}
              {insight.evidence.related_content && insight.evidence.related_content.length > 0 && (
                <div>
                  <p className="text-sm font-medium text-muted-foreground mb-2">{t('evidence.relatedContent')}</p>
                  <div className="space-y-2">
                    {insight.evidence.related_content.map((content, index) => (
                      <a
                        key={index}
                        href={content.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 text-sm text-primary hover:underline"
                      >
                        <LinkIcon className="h-3 w-3" />
                        {content.title}
                        <ExternalLink className="h-3 w-3" />
                      </a>
                    ))}
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        )}

        {/* Suggested Actions */}
        {insight.suggested_actions && insight.suggested_actions.length > 0 && (
          <Card className="md:col-span-2">
            <CardHeader>
              <CardTitle>{t('actions.title')}</CardTitle>
              <CardDescription>{t('actions.description')}</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {insight.suggested_actions.map((action, index) => (
                  <div
                    key={index}
                    className="flex items-start justify-between rounded-lg border p-3"
                  >
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <FileText className="h-4 w-4 text-muted-foreground" />
                        <span className="font-medium">{action.title}</span>
                        <Badge variant="outline" className="text-xs">
                          {action.type.replace('_', ' ')}
                        </Badge>
                      </div>
                      <p className="text-sm text-muted-foreground">{action.priority} priority</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        )}

        {/* Notes */}
        <Card className="md:col-span-2">
          <CardHeader>
            <CardTitle>{t('notes.title')}</CardTitle>
            <CardDescription>{t('notes.description')}</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <Textarea
              value={notes || insight.notes || ''}
              onChange={(e) => setNotes(e.target.value)}
              placeholder={t('notes.placeholder')}
              rows={4}
            />
            <Button
              onClick={handleSaveNotes}
              disabled={updateNotes.isPending}
              size="sm"
            >
              {updateNotes.isPending ? t('notes.saving') : t('notes.save')}
            </Button>
          </CardContent>
        </Card>
      </div>

      {/* Approve Dialog */}
      <Dialog open={showApproveDialog} onOpenChange={setShowApproveDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{t('approveDialog.title')}</DialogTitle>
            <DialogDescription>{t('approveDialog.description')}</DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <Textarea
              value={approveNotes}
              onChange={(e) => setApproveNotes(e.target.value)}
              placeholder={t('approveDialog.notesPlaceholder')}
              rows={3}
            />
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowApproveDialog(false)}>
              {t('cancel')}
            </Button>
            <Button onClick={handleApprove} disabled={approveInsight.isPending}>
              {approveInsight.isPending ? t('approving') : t('approve')}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Reject Dialog */}
      <Dialog open={showRejectDialog} onOpenChange={setShowRejectDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{t('rejectDialog.title')}</DialogTitle>
            <DialogDescription>{t('rejectDialog.description')}</DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <Textarea
              value={rejectReason}
              onChange={(e) => setRejectReason(e.target.value)}
              placeholder={t('rejectDialog.reasonPlaceholder')}
              rows={3}
            />
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowRejectDialog(false)}>
              {t('cancel')}
            </Button>
            <Button variant="destructive" onClick={handleReject} disabled={rejectInsight.isPending}>
              {rejectInsight.isPending ? t('rejecting') : t('reject')}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}

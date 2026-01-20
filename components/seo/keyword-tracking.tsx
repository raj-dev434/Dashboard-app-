'use client';

import { useState, useEffect } from 'react';
import { useTranslations } from 'next-intl';
import { apiClient, API_ENDPOINTS } from '@/lib/api';
import type { KeywordRanking } from '@/lib/api/types';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Loader2, Search, TrendingUp, TrendingDown, Minus } from 'lucide-react';

interface KeywordTrackingProps {
  siteId?: string;
}

export function KeywordTracking({ siteId }: KeywordTrackingProps) {
  const t = useTranslations('seo.keywords');
  const [keywords, setKeywords] = useState<KeywordRanking[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');

  useEffect(() => {
    loadKeywords();
  }, [siteId]);

  const loadKeywords = async () => {
    setLoading(true);
    try {
      const data = await apiClient.get<KeywordRanking[] | { keywords: KeywordRanking[] }>(
        API_ENDPOINTS.SEO.KEYWORDS(siteId)
      );
      const keywordsList = Array.isArray(data) ? data : (data as { keywords: KeywordRanking[] }).keywords || [];
      setKeywords(keywordsList);
    } catch (err) {
      console.error('Failed to load keywords:', err);
      setKeywords([]);
    } finally {
      setLoading(false);
    }
  };

  const filteredKeywords = keywords.filter((keyword) =>
    keyword.keyword.toLowerCase().includes(search.toLowerCase())
  );

  if (loading) {
    return (
      <Card>
        <CardContent className="py-8">
          <div className="flex items-center justify-center">
            <Loader2 className="h-6 w-6 animate-spin text-primary" />
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>{t('title')}</CardTitle>
        <CardDescription>{t('description')}</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              placeholder={t('searchPlaceholder')}
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-9"
            />
          </div>

          {filteredKeywords.length === 0 ? (
            <div className="py-8 text-center text-muted-foreground">
              {t('noKeywords')}
            </div>
          ) : (
            <div className="rounded-lg border">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>{t('keyword')}</TableHead>
                    <TableHead>{t('currentRanking')}</TableHead>
                    <TableHead>{t('previousRanking')}</TableHead>
                    <TableHead>{t('change')}</TableHead>
                    <TableHead>{t('searchVolume')}</TableHead>
                    <TableHead>{t('competition')}</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredKeywords.map((keyword, index) => (
                    <TableRow key={index}>
                      <TableCell className="font-medium">{keyword.keyword}</TableCell>
                      <TableCell>
                        {keyword.current_ranking ? (
                          <Badge variant="outline">#{keyword.current_ranking}</Badge>
                        ) : (
                          <span className="text-muted-foreground">{t('notRanked')}</span>
                        )}
                      </TableCell>
                      <TableCell>
                        {keyword.previous_ranking ? (
                          <span>#{keyword.previous_ranking}</span>
                        ) : (
                          <span className="text-muted-foreground">-</span>
                        )}
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-1">
                          {keyword.change > 0 ? (
                            <>
                              <TrendingUp className="h-4 w-4 text-green-600" />
                              <span className="text-green-600">+{keyword.change}</span>
                            </>
                          ) : keyword.change < 0 ? (
                            <>
                              <TrendingDown className="h-4 w-4 text-red-600" />
                              <span className="text-red-600">{keyword.change}</span>
                            </>
                          ) : (
                            <>
                              <Minus className="h-4 w-4 text-muted-foreground" />
                              <span className="text-muted-foreground">0</span>
                            </>
                          )}
                        </div>
                      </TableCell>
                      <TableCell>{keyword.search_volume.toLocaleString()}</TableCell>
                      <TableCell>
                        <Badge variant="secondary">{keyword.competition}</Badge>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}

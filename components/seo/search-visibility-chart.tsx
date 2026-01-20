'use client';

import { useState, useEffect } from 'react';
import { useTranslations } from 'next-intl';
import { apiClient, API_ENDPOINTS } from '@/lib/api';
import type { SearchVisibility } from '@/lib/api/types';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { Loader2 } from 'lucide-react';

interface SearchVisibilityChartProps {
  siteId?: string;
}

export function SearchVisibilityChart({ siteId }: SearchVisibilityChartProps) {
  const t = useTranslations('seo.visibility');
  const [data, setData] = useState<SearchVisibility[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadChartData();
  }, [siteId]);

  const loadChartData = async () => {
    setLoading(true);
    try {
      const response = await apiClient.get<{ data: SearchVisibility[] } | SearchVisibility[]>(
        API_ENDPOINTS.SEO.VISIBILITY_CHART(siteId),
        { params: { days: '30' } }
      );

      const chartData = Array.isArray(response) ? response : (response as { data: SearchVisibility[] }).data || [];
      setData(chartData.map((item) => ({
        ...item,
        date: new Date(item.date).toLocaleDateString(),
      })));
    } catch (err) {
      console.error('Failed to load search visibility chart data:', err);
      setData([]);
    } finally {
      setLoading(false);
    }
  };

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
        <CardTitle>{t('chartTitle')}</CardTitle>
        <CardDescription>{t('chartDescription')}</CardDescription>
      </CardHeader>
      <CardContent>
        {data.length === 0 ? (
          <div className="py-8 text-center text-muted-foreground">
            {t('noData')}
          </div>
        ) : (
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={data}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="date" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Line
                type="monotone"
                dataKey="visibility_score"
                name={t('visibilityScore')}
                stroke="#8884d8"
                strokeWidth={2}
              />
              <Line
                type="monotone"
                dataKey="ranking_keywords"
                name={t('rankingKeywords')}
                stroke="#82ca9d"
                strokeWidth={2}
              />
            </LineChart>
          </ResponsiveContainer>
        )}
      </CardContent>
    </Card>
  );
}

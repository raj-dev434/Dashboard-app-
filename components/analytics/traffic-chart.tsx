'use client';

import { useState, useEffect } from 'react';
import { useTranslations } from 'next-intl';
import { apiClient, API_ENDPOINTS } from '@/lib/api';
import type { TrafficMetrics } from '@/lib/api/types';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { Loader2 } from 'lucide-react';

interface TrafficChartProps {
  siteId?: string;
}

export function TrafficChart({ siteId }: TrafficChartProps) {
  const t = useTranslations('analytics.traffic');
  const [data, setData] = useState<TrafficMetrics[]>([]);
  const [loading, setLoading] = useState(true);
  const [metric, setMetric] = useState<'sessions' | 'pageviews' | 'unique_visitors'>('sessions');

  useEffect(() => {
    loadChartData();
  }, [siteId, metric]);

  const loadChartData = async () => {
    setLoading(true);
    try {
      const response = await apiClient.get<{ data: TrafficMetrics[] } | TrafficMetrics[]>(
        API_ENDPOINTS.ANALYTICS.TRAFFIC_CHART(siteId),
        { params: { days: '30', metric } }
      );

      const chartData = Array.isArray(response) ? response : (response as { data: TrafficMetrics[] }).data || [];
      setData(chartData.map((item) => ({
        ...item,
        date: new Date(item.date).toLocaleDateString(),
      })));
    } catch (err) {
      console.error('Failed to load traffic chart data:', err);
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
        <div className="flex items-center justify-between">
          <div>
            <CardTitle>{t('chartTitle')}</CardTitle>
            <CardDescription>{t('chartDescription')}</CardDescription>
          </div>
          <Select value={metric} onValueChange={(value) => setMetric(value as typeof metric)}>
            <SelectTrigger className="w-[180px]">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="sessions">{t('metrics.sessions')}</SelectItem>
              <SelectItem value="pageviews">{t('metrics.pageviews')}</SelectItem>
              <SelectItem value="unique_visitors">{t('metrics.uniqueVisitors')}</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </CardHeader>
      <CardContent>
        {data.length === 0 ? (
          <div className="py-8 text-center text-muted-foreground">
            {t('noData')}
          </div>
        ) : (
          <ResponsiveContainer width="100%" height={300}>
            <AreaChart data={data}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="date" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Area
                type="monotone"
                dataKey={metric}
                name={t(`metrics.${metric}`)}
                stroke="#8884d8"
                fill="#8884d8"
                fillOpacity={0.6}
              />
            </AreaChart>
          </ResponsiveContainer>
        )}
      </CardContent>
    </Card>
  );
}

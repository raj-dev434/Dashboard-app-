'use client';

import { useState, useEffect } from 'react';
import { useTranslations } from 'next-intl';
import { apiClient, API_ENDPOINTS } from '@/lib/api';
import type { PerformanceChartData } from '@/lib/api/types';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { Loader2 } from 'lucide-react';

interface PerformanceChartProps {
  siteId?: string;
  metric?: 'page_load_time' | 'ttfb' | 'dom_content_loaded' | 'fully_loaded';
}

export function PerformanceChart({ siteId, metric = 'page_load_time' }: PerformanceChartProps) {
  const t = useTranslations('analytics.performance');
  const [data, setData] = useState<PerformanceChartData[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedMetric, setSelectedMetric] = useState(metric);
  const [deviceFilter, setDeviceFilter] = useState<string>('all');

  useEffect(() => {
    loadChartData();
  }, [siteId, selectedMetric, deviceFilter]);

  const loadChartData = async () => {
    setLoading(true);
    try {
      const params: Record<string, string> = {
        metric: selectedMetric,
        days: '30',
      };
      if (deviceFilter !== 'all') {
        params.device_type = deviceFilter;
      }

      const response = await apiClient.get<{ data: PerformanceChartData[] } | PerformanceChartData[]>(
        API_ENDPOINTS.ANALYTICS.PERFORMANCE_CHART(siteId),
        { params }
      );

      const chartData = Array.isArray(response) ? response : (response as { data: PerformanceChartData[] }).data || [];
      setData(chartData.map((item) => ({
        ...item,
        timestamp: new Date(item.timestamp).toLocaleDateString(),
      })));
    } catch (err) {
      console.error('Failed to load performance chart data:', err);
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
          <div className="flex items-center gap-2">
            <Select value={selectedMetric} onValueChange={setSelectedMetric}>
              <SelectTrigger className="w-[180px]">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="page_load_time">{t('metrics.pageLoadTime')}</SelectItem>
                <SelectItem value="ttfb">{t('metrics.ttfb')}</SelectItem>
                <SelectItem value="dom_content_loaded">{t('metrics.domContentLoaded')}</SelectItem>
                <SelectItem value="fully_loaded">{t('metrics.fullyLoaded')}</SelectItem>
              </SelectContent>
            </Select>
            <Select value={deviceFilter} onValueChange={setDeviceFilter}>
              <SelectTrigger className="w-[120px]">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">{t('allDevices')}</SelectItem>
                <SelectItem value="mobile">{t('mobile')}</SelectItem>
                <SelectItem value="desktop">{t('desktop')}</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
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
              <XAxis dataKey="timestamp" />
              <YAxis />
              <Tooltip />
              <Legend />
              {deviceFilter === 'all' ? (
                <>
                  <Line
                    type="monotone"
                    dataKey="value"
                    name={t('allDevices')}
                    stroke="#8884d8"
                    strokeWidth={2}
                  />
                </>
              ) : (
                <Line
                  type="monotone"
                  dataKey="value"
                  name={t(`device.${deviceFilter}`)}
                  stroke="#8884d8"
                  strokeWidth={2}
                />
              )}
            </LineChart>
          </ResponsiveContainer>
        )}
      </CardContent>
    </Card>
  );
}

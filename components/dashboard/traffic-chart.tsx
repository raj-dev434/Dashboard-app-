'use client';

import { useTranslations } from 'next-intl';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts';

interface TrafficChartProps {
  data: Array<{
    date: string;
    traffic: number;
    clicks?: number;
    rankings?: number;
  }>;
  loading?: boolean;
}

export function TrafficChart({ data, loading }: TrafficChartProps) {
  const t = useTranslations('dashboard');

  if (loading) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>{t('trafficChart')}</CardTitle>
          <CardDescription>{t('trafficChartDesc')}</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="h-[300px] flex items-center justify-center">
            <div className="text-sm text-muted-foreground">{t('loading')}</div>
          </div>
        </CardContent>
      </Card>
    );
  }

  if (!data || data.length === 0) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>{t('trafficChart')}</CardTitle>
          <CardDescription>{t('trafficChartDesc')}</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="h-[300px] flex items-center justify-center">
            <p className="text-sm text-muted-foreground">{t('noData')}</p>
          </div>
        </CardContent>
      </Card>
    );
  }

  // Format data for chart
  const chartData = data.map((item) => ({
    date: new Date(item.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
    traffic: item.traffic || 0,
    clicks: item.clicks || 0,
    rankings: item.rankings || 0,
  }));

  return (
    <Card>
      <CardHeader>
        <CardTitle>{t('trafficChart')}</CardTitle>
        <CardDescription>{t('trafficChartDesc')}</CardDescription>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={chartData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="date" />
            <YAxis />
            <Tooltip />
            <Legend />
            <Line
              type="monotone"
              dataKey="traffic"
              stroke="#8884d8"
              name={t('traffic')}
              strokeWidth={2}
            />
            {chartData.some((d) => d.clicks > 0) && (
              <Line
                type="monotone"
                dataKey="clicks"
                stroke="#82ca9d"
                name={t('clicks')}
                strokeWidth={2}
              />
            )}
          </LineChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
}

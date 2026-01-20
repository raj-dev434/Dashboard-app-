'use client';

import {
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts';

interface ReportTrendChartProps {
  metrics: {
    traffic?: {
      current: number;
      previous: number;
      change_percent: number;
    };
    rankings?: {
      current: number;
      previous: number;
      change: number;
    };
    clicks?: {
      current: number;
      previous: number;
      change_percent: number;
    };
  };
}

export function ReportTrendChart({ metrics }: ReportTrendChartProps) {
  // Create chart data from metrics
  const chartData = [
    {
      name: 'Previous',
      traffic: metrics.traffic?.previous || 0,
      clicks: metrics.clicks?.previous || 0,
      rankings: metrics.rankings?.previous || 0,
    },
    {
      name: 'Current',
      traffic: metrics.traffic?.current || 0,
      clicks: metrics.clicks?.current || 0,
      rankings: metrics.rankings?.current || 0,
    },
  ];

  const hasData = metrics.traffic || metrics.clicks || metrics.rankings;

  if (!hasData) {
    return (
      <div className="h-[300px] flex items-center justify-center text-muted-foreground">
        No trend data available
      </div>
    );
  }

  return (
    <ResponsiveContainer width="100%" height={300}>
      <BarChart data={chartData}>
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis dataKey="name" />
        <YAxis />
        <Tooltip />
        <Legend />
        {metrics.traffic && (
          <Bar dataKey="traffic" fill="#8884d8" name="Traffic" />
        )}
        {metrics.clicks && (
          <Bar dataKey="clicks" fill="#82ca9d" name="Clicks" />
        )}
        {metrics.rankings && (
          <Bar dataKey="rankings" fill="#ffc658" name="Rankings" />
        )}
      </BarChart>
    </ResponsiveContainer>
  );
}

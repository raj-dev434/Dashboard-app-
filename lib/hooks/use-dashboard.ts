'use client';

import { useQuery } from '@tanstack/react-query';
import { apiClient, API_ENDPOINTS } from '@/lib/api';
import type { DashboardOverview } from '@/lib/api/types';

interface UseDashboardOptions {
  siteId?: string;
  dateRange?: string;
}

export function useDashboard(options: UseDashboardOptions = {}) {
  const { siteId, dateRange = '7d' } = options;

  return useQuery({
    queryKey: ['dashboard', 'overview', siteId, dateRange],
    queryFn: async () => {
      const params = new URLSearchParams();
      if (siteId) params.append('site_id', siteId);
      if (dateRange) params.append('date_range', dateRange);

      const url = `${API_ENDPOINTS.DASHBOARD.OVERVIEW}${params.toString() ? `?${params.toString()}` : ''}`;
      const response = await apiClient.get<DashboardOverview>(url);
      return response;
    },
    staleTime: 30000, // 30 seconds
    refetchOnWindowFocus: true,
  });
}

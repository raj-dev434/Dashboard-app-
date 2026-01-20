'use client';

import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { apiClient, API_ENDPOINTS } from '@/lib/api';
import type { Report, GenerateReportRequest, PaginatedResponse } from '@/lib/api/types';

interface UseReportsOptions {
  siteId?: string;
  type?: 'weekly' | 'monthly' | 'custom';
  page?: number;
  limit?: number;
}

export function useReports(options: UseReportsOptions = {}) {
  const { siteId, type, page = 1, limit = 20 } = options;

  return useQuery({
    queryKey: ['reports', siteId, type, page, limit],
    queryFn: async () => {
      const params = new URLSearchParams();
      if (siteId) params.append('site_id', siteId);
      if (type) params.append('type', type);
      params.append('page', page.toString());
      params.append('limit', limit.toString());

      const url = `${API_ENDPOINTS.REPORTS.LIST}${params.toString() ? `?${params.toString()}` : ''}`;
      const response = await apiClient.get<PaginatedResponse<Report>>(url);
      return response;
    },
    staleTime: 30000,
  });
}

export function useReport(reportId: string) {
  return useQuery({
    queryKey: ['report', reportId],
    queryFn: async () => {
      const response = await apiClient.get<ReportDetail>(API_ENDPOINTS.REPORTS.GET(reportId));
      return response;
    },
    enabled: !!reportId,
    staleTime: 30000,
  });
}

export function useGenerateReport() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (data: GenerateReportRequest) => {
      const response = await apiClient.post<{
        id: string;
        status: 'generating';
        estimated_completion: string;
      }>(API_ENDPOINTS.REPORTS.GENERATE, data);
      return response;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['reports'] });
    },
  });
}

export function useExportReport() {
  return useMutation({
    mutationFn: async ({ reportId, format }: { reportId: string; format: 'pdf' | 'markdown' }) => {
      const blob = await apiClient.get<Blob>(
        `${API_ENDPOINTS.REPORTS.EXPORT(reportId)}?format=${format}`,
        {
          responseType: 'blob',
        } as any
      );
      return { blob, format };
    },
  });
}

// Extended Report type for detail view
export interface ReportDetail extends Report {
  content?: {
    summary?: string;
    sections?: Array<{
      title: string;
      content: string;
      charts?: any[];
    }>;
    insights?: Array<{
      id: string;
      title: string;
      priority: 'high' | 'medium' | 'low';
      evidence?: any;
    }>;
  };
  metrics?: {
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

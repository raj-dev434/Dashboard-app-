'use client';

import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { apiClient, API_ENDPOINTS } from '@/lib/api';
import type { Insight, ApproveInsightRequest, RejectInsightRequest, PaginatedResponse } from '@/lib/api/types';

interface UseInsightsOptions {
  siteId?: string;
  status?: 'pending' | 'approved' | 'rejected' | 'executed';
  priority?: 'high' | 'medium' | 'low';
  page?: number;
  limit?: number;
}

export function useInsights(options: UseInsightsOptions = {}) {
  const { siteId, status, priority, page = 1, limit = 20 } = options;

  return useQuery({
    queryKey: ['insights', siteId, status, priority, page, limit],
    queryFn: async () => {
      const params = new URLSearchParams();
      if (siteId) params.append('site_id', siteId);
      if (status) params.append('status', status);
      if (priority) params.append('priority', priority);
      params.append('page', page.toString());
      params.append('limit', limit.toString());

      const url = `${API_ENDPOINTS.INSIGHTS.LIST}${params.toString() ? `?${params.toString()}` : ''}`;
      const response = await apiClient.get<PaginatedResponse<Insight>>(url);
      return response;
    },
    staleTime: 30000, // 30 seconds
  });
}

export function useInsight(insightId: string) {
  return useQuery({
    queryKey: ['insight', insightId],
    queryFn: async () => {
      const response = await apiClient.get<Insight>(API_ENDPOINTS.INSIGHTS.GET(insightId));
      return response;
    },
    enabled: !!insightId,
    staleTime: 30000,
  });
}

export function useApproveInsight() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ insightId, data }: { insightId: string; data?: ApproveInsightRequest }) => {
      const response = await apiClient.post<Insight>(API_ENDPOINTS.INSIGHTS.APPROVE(insightId), data || {});
      return response;
    },
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: ['insights'] });
      queryClient.invalidateQueries({ queryKey: ['insight', variables.insightId] });
    },
  });
}

export function useRejectInsight() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ insightId, data }: { insightId: string; data?: RejectInsightRequest }) => {
      const response = await apiClient.post<Insight>(API_ENDPOINTS.INSIGHTS.REJECT(insightId), data || {});
      return response;
    },
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: ['insights'] });
      queryClient.invalidateQueries({ queryKey: ['insight', variables.insightId] });
    },
  });
}

export function useUpdateInsightNotes() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ insightId, notes }: { insightId: string; notes: string }) => {
      const response = await apiClient.patch<Insight>(API_ENDPOINTS.INSIGHTS.UPDATE_NOTES(insightId), { notes });
      return response;
    },
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: ['insights'] });
      queryClient.invalidateQueries({ queryKey: ['insight', variables.insightId] });
    },
  });
}

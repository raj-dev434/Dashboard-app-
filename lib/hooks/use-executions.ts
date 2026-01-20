'use client';

import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { apiClient, API_ENDPOINTS } from '@/lib/api';
import type { PaginatedResponse } from '@/lib/api/types';

// Execution Types
export interface Execution {
  id: string;
  type: 'create_post' | 'update_post' | 'publish_post';
  status: 'pending' | 'in_progress' | 'completed' | 'failed';
  site_id: string;
  site_domain?: string;
  insight_id?: string;
  post_id?: string;
  created_at: string;
  completed_at?: string;
  error?: string;
}

export interface ExecutionDetail extends Execution {
  result?: {
    success: boolean;
    wordpress_post_id?: number;
    wordpress_url?: string;
  };
  logs?: ExecutionLog[];
}

export interface ExecutionLog {
  timestamp: string;
  level: 'info' | 'warning' | 'error';
  message: string;
  metadata?: Record<string, unknown>;
}

interface UseExecutionsOptions {
  siteId?: string;
  status?: 'pending' | 'in_progress' | 'completed' | 'failed';
  page?: number;
  limit?: number;
}

export function useExecutions(options: UseExecutionsOptions = {}) {
  const { siteId, status, page = 1, limit = 20 } = options;

  return useQuery({
    queryKey: ['executions', siteId, status, page, limit],
    queryFn: async () => {
      const params = new URLSearchParams();
      if (siteId) params.append('site_id', siteId);
      if (status) params.append('status', status);
      params.append('page', page.toString());
      params.append('limit', limit.toString());

      const url = `${API_ENDPOINTS.EXECUTIONS.LIST}${params.toString() ? `?${params.toString()}` : ''}`;
      const response = await apiClient.get<PaginatedResponse<Execution>>(url);
      return response;
    },
    staleTime: 10000, // 10 seconds for real-time updates
    refetchInterval: 30000, // Poll every 30 seconds for pending/in_progress
  });
}

export function useExecution(executionId: string) {
  return useQuery({
    queryKey: ['executions', executionId],
    queryFn: async () => {
      const response = await apiClient.get<ExecutionDetail>(API_ENDPOINTS.EXECUTIONS.GET(executionId));
      return response;
    },
    enabled: !!executionId,
    staleTime: 10000,
    refetchInterval: (query) => {
      const data = query.state.data as ExecutionDetail | undefined;
      if (data?.status === 'pending' || data?.status === 'in_progress') {
        return 5000; // Poll every 5 seconds for active executions
      }
      return false;
    },
  });
}

export function useExecutionLogs(executionId: string) {
  return useQuery({
    queryKey: ['executions', executionId, 'logs'],
    queryFn: async () => {
      const response = await apiClient.get<{ execution_id: string; logs: ExecutionLog[] }>(
        API_ENDPOINTS.EXECUTIONS.LOGS(executionId)
      );
      return response;
    },
    enabled: !!executionId,
    staleTime: 5000,
    refetchInterval: 10000, // Poll logs every 10 seconds
  });
}

export function useRetryExecution() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (executionId: string) => {
      const response = await apiClient.post<Execution>(API_ENDPOINTS.EXECUTIONS.RETRY(executionId));
      return response;
    },
    onSuccess: (_, executionId) => {
      queryClient.invalidateQueries({ queryKey: ['executions', executionId] });
      queryClient.invalidateQueries({ queryKey: ['executions'] });
    },
  });
}

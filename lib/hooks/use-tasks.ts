'use client';

import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { apiClient, API_ENDPOINTS } from '@/lib/api';
import type { PaginatedResponse } from '@/lib/api/types';

// Task Types
export interface Task {
  id: string;
  title: string;
  description: string;
  status: 'todo' | 'in_progress' | 'done';
  priority: 'high' | 'medium' | 'low';
  insight_id?: string;
  site_id: string;
  assignee_id?: string;
  notes?: string;
  created_at: string;
  completed_at?: string;
}

export interface UpdateTaskStatusRequest {
  status: 'todo' | 'in_progress' | 'done';
}

export interface UpdateTaskNotesRequest {
  notes: string;
}

interface UseTasksOptions {
  insightId?: string;
  status?: 'todo' | 'in_progress' | 'done';
  page?: number;
  limit?: number;
}

export function useTasks(options: UseTasksOptions = {}) {
  const { insightId, status, page = 1, limit = 20 } = options;

  return useQuery({
    queryKey: ['tasks', insightId, status, page, limit],
    queryFn: async () => {
      const params = new URLSearchParams();
      if (insightId) params.append('insight_id', insightId);
      if (status) params.append('status', status);
      params.append('page', page.toString());
      params.append('limit', limit.toString());

      const url = `${API_ENDPOINTS.TASKS.LIST}${params.toString() ? `?${params.toString()}` : ''}`;
      const response = await apiClient.get<PaginatedResponse<Task>>(url);
      return response;
    },
    staleTime: 30000,
  });
}

export function useUpdateTaskStatus() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ taskId, status }: { taskId: string; status: 'todo' | 'in_progress' | 'done' }) => {
      const response = await apiClient.patch<Task>(
        API_ENDPOINTS.TASKS.UPDATE_STATUS(taskId),
        { status }
      );
      return response;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['tasks'] });
    },
  });
}

export function useUpdateTaskNotes() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ taskId, notes }: { taskId: string; notes: string }) => {
      const response = await apiClient.patch<Task>(
        API_ENDPOINTS.TASKS.UPDATE_NOTES(taskId),
        { notes }
      );
      return response;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['tasks'] });
    },
  });
}

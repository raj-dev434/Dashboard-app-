'use client';

import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { apiClient, API_ENDPOINTS } from '@/lib/api';
import type { Post, CreatePostRequest, PaginatedResponse } from '@/lib/api/types';

interface UsePostsOptions {
  siteId: string;
  status?: 'draft' | 'published' | 'scheduled';
  page?: number;
  limit?: number;
}

export function usePosts(options: UsePostsOptions) {
  const { siteId, status, page = 1, limit = 20 } = options;

  return useQuery({
    queryKey: ['posts', siteId, status, page, limit],
    queryFn: async () => {
      const params = new URLSearchParams();
      if (status) params.append('status', status);
      params.append('page', page.toString());
      params.append('limit', limit.toString());

      const url = `${API_ENDPOINTS.POSTS.LIST(siteId)}${params.toString() ? `?${params.toString()}` : ''}`;
      const response = await apiClient.get<PaginatedResponse<Post>>(url);
      return response;
    },
    enabled: !!siteId,
    staleTime: 30000,
  });
}

export function usePost(postId: string) {
  return useQuery({
    queryKey: ['post', postId],
    queryFn: async () => {
      const response = await apiClient.get<Post>(API_ENDPOINTS.POSTS.GET(postId));
      return response;
    },
    enabled: !!postId,
    staleTime: 30000,
  });
}

export function useCreatePost() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ siteId, data }: { siteId: string; data: CreatePostRequest }) => {
      const response = await apiClient.post<Post>(API_ENDPOINTS.POSTS.CREATE_MANUAL(siteId), data);
      return response;
    },
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: ['posts', variables.siteId] });
    },
  });
}

export function useUpdatePost() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ postId, data }: { postId: string; data: Partial<CreatePostRequest> }) => {
      const response = await apiClient.put<Post>(API_ENDPOINTS.POSTS.UPDATE(postId), data);
      return response;
    },
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: ['posts'] });
      queryClient.invalidateQueries({ queryKey: ['post', data.id] });
    },
  });
}

export function usePublishPost() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ postId, data }: { postId: string; data?: { wordpress_post_id?: number; categories?: string[]; tags?: string[] } }) => {
      const response = await apiClient.post<Post>(API_ENDPOINTS.POSTS.PUBLISH(postId), data || {});
      return response;
    },
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: ['posts'] });
      queryClient.invalidateQueries({ queryKey: ['post', data.id] });
    },
  });
}

export function useSchedulePost() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ postId, scheduledAt }: { postId: string; scheduledAt: string }) => {
      const response = await apiClient.post<Post>(API_ENDPOINTS.POSTS.SCHEDULE(postId), {
        scheduled_at: scheduledAt,
      });
      return response;
    },
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: ['posts'] });
      queryClient.invalidateQueries({ queryKey: ['post', data.id] });
    },
  });
}

export function useDeletePost() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (postId: string) => {
      await apiClient.delete(API_ENDPOINTS.POSTS.DELETE(postId));
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['posts'] });
    },
  });
}

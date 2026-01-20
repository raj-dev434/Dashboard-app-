'use client';

import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { apiClient, API_ENDPOINTS } from '@/lib/api';
import type { GenerateAIPostRequest, Post } from '@/lib/api/types';

export function useGenerateAIPost() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ siteId, data }: { siteId: string; data: GenerateAIPostRequest }) => {
      const response = await apiClient.post<{
        id: string;
        status: 'generating';
        estimated_completion: string;
        credits_used: number;
      }>(API_ENDPOINTS.POSTS.CREATE_AI(siteId), data);
      return response;
    },
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: ['posts', variables.siteId] });
    },
  });
}

export function useAIGenerationStatus(postId: string, enabled: boolean = true) {
  return useQuery({
    queryKey: ['ai-generation-status', postId],
    queryFn: async () => {
      const response = await apiClient.get<{
        id: string;
        status: 'generating' | 'completed' | 'failed';
        progress: number;
        estimated_completion: string;
        error: string | null;
      }>(API_ENDPOINTS.POSTS.GENERATION_STATUS(postId));
      return response;
    },
    enabled: enabled && !!postId,
    refetchInterval: (data) => {
      // Poll every 2 seconds if generating, stop if completed or failed
      if (data?.status === 'generating') {
        return 2000;
      }
      return false;
    },
  });
}

export function useGeneratedContent(postId: string, enabled: boolean = true) {
  return useQuery({
    queryKey: ['generated-content', postId],
    queryFn: async () => {
      const response = await apiClient.get<{
        id: string;
        title: string;
        content: string;
        excerpt: string;
        seo: {
          meta_title?: string;
          meta_description?: string;
          keywords?: string[];
        };
        status: string;
        generated_at: string;
      }>(API_ENDPOINTS.POSTS.GENERATED_CONTENT(postId));
      return response;
    },
    enabled: enabled && !!postId,
  });
}

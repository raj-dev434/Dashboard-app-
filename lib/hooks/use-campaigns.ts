'use client';

import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { apiClient, API_ENDPOINTS } from '@/lib/api';
import type { PaginatedResponse } from '@/lib/api/types';

// Campaign Types
export interface Campaign {
  id: string;
  name: string;
  site_id: string;
  status: 'active' | 'completed' | 'paused';
  total_keywords: number;
  posts_generated: number;
  posts_published: number;
  created_at: string;
}

export interface CampaignDetail extends Campaign {
  keywords: Array<{
    keyword: string;
    status: 'pending' | 'generating' | 'completed' | 'failed';
    post_id?: string;
    generated_at?: string;
  }>;
  progress: {
    total: number;
    generated: number;
    published: number;
    pending: number;
  };
  settings: CampaignSettings;
}

export interface CampaignSettings {
  goal: 'topical_authority' | 'seo_optimization' | 'engagement';
  tone: 'professional' | 'casual' | 'technical';
  language: 'en' | 'nl' | 'fr';
  auto_publish: boolean;
  batch_size: number;
}

export interface CreateCampaignRequest {
  name: string;
  site_id: string;
  keywords: string[];
  settings: CampaignSettings;
}

export interface CampaignPost {
  id: string;
  title: string;
  keyword: string;
  status: 'generated' | 'published' | 'failed';
  generated_at: string;
}

interface UseCampaignsOptions {
  siteId?: string;
  status?: 'active' | 'completed' | 'paused';
  page?: number;
  limit?: number;
}

export function useCampaigns(options: UseCampaignsOptions = {}) {
  const { siteId, status, page = 1, limit = 20 } = options;

  return useQuery({
    queryKey: ['campaigns', siteId, status, page, limit],
    queryFn: async () => {
      const params = new URLSearchParams();
      if (siteId) params.append('site_id', siteId);
      if (status) params.append('status', status);
      params.append('page', page.toString());
      params.append('limit', limit.toString());

      const url = `${API_ENDPOINTS.CAMPAIGNS.LIST}${params.toString() ? `?${params.toString()}` : ''}`;
      const response = await apiClient.get<PaginatedResponse<Campaign>>(url);
      return response;
    },
    staleTime: 30000,
  });
}

export function useCampaign(campaignId: string) {
  return useQuery({
    queryKey: ['campaigns', campaignId],
    queryFn: async () => {
      const response = await apiClient.get<CampaignDetail>(API_ENDPOINTS.CAMPAIGNS.GET(campaignId));
      return response;
    },
    enabled: !!campaignId,
    staleTime: 30000,
  });
}

export function useCreateCampaign() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (data: CreateCampaignRequest) => {
      const response = await apiClient.post<Campaign>(API_ENDPOINTS.CAMPAIGNS.CREATE, data);
      return response;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['campaigns'] });
    },
  });
}

export function useCampaignPosts(campaignId: string, options: { status?: string; page?: number; limit?: number } = {}) {
  const { status, page = 1, limit = 20 } = options;

  return useQuery({
    queryKey: ['campaigns', campaignId, 'posts', status, page, limit],
    queryFn: async () => {
      const params = new URLSearchParams();
      if (status) params.append('status', status);
      params.append('page', page.toString());
      params.append('limit', limit.toString());

      const url = `${API_ENDPOINTS.CAMPAIGNS.POSTS(campaignId)}${params.toString() ? `?${params.toString()}` : ''}`;
      const response = await apiClient.get<PaginatedResponse<CampaignPost>>(url);
      return response;
    },
    enabled: !!campaignId,
    staleTime: 30000,
  });
}

export function useBatchApproveCampaignPosts() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ campaignId, postIds }: { campaignId: string; postIds: string[] }) => {
      const response = await apiClient.post<{ approved: number }>(
        API_ENDPOINTS.CAMPAIGNS.BATCH_APPROVE(campaignId),
        { post_ids: postIds }
      );
      return response;
    },
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: ['campaigns', variables.campaignId] });
      queryClient.invalidateQueries({ queryKey: ['campaigns', variables.campaignId, 'posts'] });
    },
  });
}

'use client';

import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { apiClient, API_ENDPOINTS } from '@/lib/api';
import type { Site, CreateSiteRequest, ConnectSiteRequest, PaginatedResponse } from '@/lib/api/types';

interface UseSitesOptions {
  projectId?: string;
  status?: string;
  page?: number;
  limit?: number;
}

export function useSites(options: UseSitesOptions = {}) {
  const { projectId, status, page = 1, limit = 20 } = options;

  return useQuery({
    queryKey: ['sites', projectId, status, page, limit],
    queryFn: async () => {
      const params = new URLSearchParams();
      if (projectId) params.append('project_id', projectId);
      if (status) params.append('status', status);
      params.append('page', page.toString());
      params.append('limit', limit.toString());

      const url = `${API_ENDPOINTS.SITES.LIST}${params.toString() ? `?${params.toString()}` : ''}`;
      const response = await apiClient.get<PaginatedResponse<Site>>(url);
      return response;
    },
    staleTime: 30000, // 30 seconds
  });
}

export function useSite(siteId: string) {
  return useQuery({
    queryKey: ['site', siteId],
    queryFn: async () => {
      const response = await apiClient.get<Site>(API_ENDPOINTS.SITES.GET(siteId));
      return response;
    },
    enabled: !!siteId,
    staleTime: 30000,
  });
}

export function useCreateSite() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (data: CreateSiteRequest) => {
      const response = await apiClient.post<Site>(API_ENDPOINTS.SITES.CREATE, data);
      return response;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['sites'] });
    },
  });
}

export function useConnectSite() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ siteId, data }: { siteId: string; data: ConnectSiteRequest }) => {
      const response = await apiClient.post<Site>(API_ENDPOINTS.SITES.CONNECT(siteId), data);
      return response;
    },
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: ['sites'] });
      queryClient.invalidateQueries({ queryKey: ['site', variables.siteId] });
    },
  });
}

export function useTestConnection() {
  return useMutation({
    mutationFn: async (siteId: string) => {
      const response = await apiClient.post<{ status: string; message: string; health?: any }>(
        API_ENDPOINTS.SITES.TEST_CONNECTION(siteId)
      );
      return response;
    },
  });
}

export function useUpdateSite() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ siteId, data }: { siteId: string; data: Partial<Site> }) => {
      const response = await apiClient.put<Site>(API_ENDPOINTS.SITES.UPDATE(siteId), data);
      return response;
    },
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: ['sites'] });
      queryClient.invalidateQueries({ queryKey: ['site', variables.siteId] });
    },
  });
}

export function useDeleteSite() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (siteId: string) => {
      await apiClient.delete(API_ENDPOINTS.SITES.DELETE(siteId));
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['sites'] });
    },
  });
}

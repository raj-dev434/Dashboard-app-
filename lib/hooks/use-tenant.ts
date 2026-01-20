'use client';

import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { apiClient, API_ENDPOINTS } from '@/lib/api';
import type { Tenant, UpdateTenantRequest } from '@/lib/api/types';

export function useTenant() {
  return useQuery({
    queryKey: ['tenant'],
    queryFn: async () => {
      const response = await apiClient.get<Tenant>(API_ENDPOINTS.TENANTS.ME);
      return response;
    },
    staleTime: 30000,
  });
}

export function useUpdateTenant() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (data: UpdateTenantRequest) => {
      const response = await apiClient.put<Tenant>(API_ENDPOINTS.TENANTS.UPDATE, data);
      return response;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['tenant'] });
    },
  });
}

'use client';

import { useMutation } from '@tanstack/react-query';
import { apiClient, API_ENDPOINTS } from '@/lib/api';

export interface EmailPreviewRequest {
  template: 'weekly' | 'monthly' | 'custom';
  recipient_email?: string;
}

export interface EmailPreviewResponse {
  subject: string;
  html: string;
  text: string;
}

export interface SendTestEmailRequest {
  recipient_email: string;
}

export interface SendTestEmailResponse {
  message: string;
  sent_at: string;
}

export function usePreviewEmail() {
  return useMutation({
    mutationFn: async ({ reportId, data }: { reportId: string; data: EmailPreviewRequest }) => {
      const response = await apiClient.post<EmailPreviewResponse>(
        API_ENDPOINTS.REPORTS.PREVIEW_EMAIL(reportId),
        data
      );
      return response;
    },
  });
}

export function useSendTestEmail() {
  return useMutation({
    mutationFn: async ({ reportId, data }: { reportId: string; data: SendTestEmailRequest }) => {
      const response = await apiClient.post<SendTestEmailResponse>(
        API_ENDPOINTS.REPORTS.SEND_TEST_EMAIL(reportId),
        data
      );
      return response;
    },
  });
}

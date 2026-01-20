'use client';

import { useState, useEffect } from 'react';
import { useAuth } from './use-auth';
import { apiClient, API_ENDPOINTS } from '@/lib/api';

export interface OnboardingStatus {
  completed: boolean;
  current_step?: string;
  steps_completed: string[];
}

export function useOnboarding() {
  const { user } = useAuth();
  const [onboardingStatus, setOnboardingStatus] = useState<OnboardingStatus | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (user) {
      checkOnboardingStatus();
    }
  }, [user]);

  const checkOnboardingStatus = async () => {
    try {
      // Check if user has sites (indicates onboarding completion)
      const sites = await apiClient.get(API_ENDPOINTS.SITES.LIST);
      const hasSites = sites.data && sites.data.length > 0;

      setOnboardingStatus({
        completed: hasSites,
        steps_completed: hasSites ? ['welcome', 'site', 'integration', 'tour'] : [],
      });
    } catch (err) {
      // If error, assume onboarding not completed
      setOnboardingStatus({
        completed: false,
        steps_completed: [],
      });
    } finally {
      setLoading(false);
    }
  };

  const shouldShowOnboarding = () => {
    if (!user) return false;
    if (loading) return false;
    return !onboardingStatus?.completed;
  };

  return {
    onboardingStatus,
    loading,
    shouldShowOnboarding: shouldShowOnboarding(),
    checkOnboardingStatus,
  };
}

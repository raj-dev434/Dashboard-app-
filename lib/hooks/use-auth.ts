'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { apiClient, API_ENDPOINTS } from '@/lib/api';
import type {
  LoginRequest,
  LoginResponse,
  SignupRequest,
  SignupResponse,
  User,
} from '@/lib/api/types';

export interface UseAuthReturn {
  user: User | null;
  loading: boolean;
  error: string | null;
  login: (email: string, password: string) => Promise<void>;
  signup: (data: SignupRequest) => Promise<void>;
  logout: () => Promise<void>;
  refreshUser: () => Promise<void>;
}

export function useAuth(): UseAuthReturn {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const router = useRouter();

  const login = async (email: string, password: string) => {
    setLoading(true);
    setError(null);

    try {
      const response = await apiClient.post<LoginResponse>(API_ENDPOINTS.AUTH.LOGIN, {
        email,
        password,
      } as LoginRequest);

      // Save tokens
      apiClient.setTokens({
        access_token: response.access_token,
        refresh_token: response.refresh_token,
        expires_in: response.expires_in,
      });

      // Set user
      setUser(response.user);

      // Redirect to dashboard
      router.push('/dashboard');
    } catch (err: unknown) {
      const error = err as { code?: string; message?: string };
      setError(error.message || 'Login failed. Please check your credentials.');
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const signup = async (data: SignupRequest) => {
    setLoading(true);
    setError(null);

    try {
      const response = await apiClient.post<SignupResponse>(API_ENDPOINTS.AUTH.SIGNUP, data);

      // Save tokens
      apiClient.setTokens({
        access_token: response.access_token,
        refresh_token: response.refresh_token,
      });

      // Set user
      setUser(response.user);

      // Redirect based on email verification status
      if (response.user.email_verified) {
        router.push('/dashboard');
      } else {
        router.push('/auth/verify-email');
      }
    } catch (err: unknown) {
      const error = err as { code?: string; message?: string };
      setError(error.message || 'Signup failed. Please try again.');
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const logout = async () => {
    setLoading(true);
    setError(null);

    try {
      await apiClient.post(API_ENDPOINTS.AUTH.LOGOUT);
    } catch (err) {
      // Continue with logout even if API call fails
      console.error('Logout API call failed:', err);
    } finally {
      // Clear tokens and user
      apiClient.clearAuth();
      setUser(null);
      setLoading(false);

      // Redirect to login
      router.push('/auth/login');
    }
  };

  const refreshUser = async () => {
    if (!apiClient.isAuthenticated()) {
      setUser(null);
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const user = await apiClient.get<User>(API_ENDPOINTS.AUTH.ME);
      setUser(user);
    } catch (err: unknown) {
      const error = err as { code?: string; message?: string };
      setError(error.message || 'Failed to fetch user data.');
      apiClient.clearAuth();
      setUser(null);
      router.push('/auth/login');
    } finally {
      setLoading(false);
    }
  };

  return {
    user,
    loading,
    error,
    login,
    signup,
    logout,
    refreshUser,
  };
}

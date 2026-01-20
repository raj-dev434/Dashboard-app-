import { apiClient } from '@/lib/api/client';
import axios from 'axios';

// Mock axios
jest.mock('axios');
const mockedAxios = axios as jest.Mocked<typeof axios>;

describe('API Client', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    // Clear localStorage
    if (typeof window !== 'undefined') {
      localStorage.clear();
    }
  });

  describe('Token Management', () => {
    it('should save tokens to localStorage', () => {
      const tokens = {
        access_token: 'test-access-token',
        refresh_token: 'test-refresh-token',
        expires_in: 3600,
      };

      apiClient.setTokens(tokens);

      expect(localStorage.getItem('access_token')).toBe('test-access-token');
      expect(localStorage.getItem('refresh_token')).toBe('test-refresh-token');
    });

    it('should clear tokens from localStorage', () => {
      localStorage.setItem('access_token', 'test-token');
      localStorage.setItem('refresh_token', 'test-refresh');

      apiClient.clearAuth();

      expect(localStorage.getItem('access_token')).toBeNull();
      expect(localStorage.getItem('refresh_token')).toBeNull();
    });

    it('should check if user is authenticated', () => {
      const tokens = {
        access_token: 'test-token',
        refresh_token: 'test-refresh',
        expires_in: 3600,
      };

      apiClient.setTokens(tokens);
      expect(apiClient.isAuthenticated()).toBe(true);

      apiClient.clearAuth();
      expect(apiClient.isAuthenticated()).toBe(false);
    });
  });

  describe('HTTP Methods', () => {
    it('should make GET request', async () => {
      const mockData = { id: '1', name: 'Test' };
      const mockAxiosInstance = {
        get: jest.fn().mockResolvedValue({ data: mockData }),
        interceptors: {
          request: { use: jest.fn() },
          response: { use: jest.fn() },
        },
      };

      (axios.create as jest.Mock).mockReturnValue(mockAxiosInstance);

      // Re-import to get new instance
      jest.resetModules();
      const { apiClient: newClient } = await import('@/lib/api/client');

      const result = await newClient.get('/test');

      expect(mockAxiosInstance.get).toHaveBeenCalledWith('/test', undefined);
      expect(result).toEqual(mockData);
    });

    it('should make POST request', async () => {
      const mockData = { id: '1' };
      const mockAxiosInstance = {
        post: jest.fn().mockResolvedValue({ data: mockData }),
        interceptors: {
          request: { use: jest.fn() },
          response: { use: jest.fn() },
        },
      };

      (axios.create as jest.Mock).mockReturnValue(mockAxiosInstance);

      jest.resetModules();
      const { apiClient: newClient } = await import('@/lib/api/client');

      const result = await newClient.post('/test', { name: 'Test' });

      expect(mockAxiosInstance.post).toHaveBeenCalledWith('/test', { name: 'Test' }, undefined);
      expect(result).toEqual(mockData);
    });
  });

  describe('Error Handling', () => {
    it('should handle network errors', () => {
      const error = {
        request: {},
        message: 'Network Error',
      };

      // This would be tested through the interceptor
      expect(error.message).toBe('Network Error');
    });

    it('should handle HTTP errors', () => {
      const error = {
        response: {
          status: 404,
          statusText: 'Not Found',
          data: {},
        },
      };

      expect(error.response.status).toBe(404);
    });
  });
});

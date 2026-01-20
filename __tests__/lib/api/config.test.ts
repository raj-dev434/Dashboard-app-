import { API_BASE_URL, API_ENDPOINTS } from '@/lib/api/config';

describe('API Configuration', () => {
  describe('API_BASE_URL', () => {
    it('should use environment variable if set', () => {
      const originalEnv = process.env.NEXT_PUBLIC_API_URL;
      process.env.NEXT_PUBLIC_API_URL = 'https://custom-api.example.com';
      
      // Re-import to get new value
      jest.resetModules();
      const { API_BASE_URL: newUrl } = require('@/lib/api/config');
      
      expect(newUrl).toBe('https://custom-api.example.com');
      
      // Restore
      process.env.NEXT_PUBLIC_API_URL = originalEnv;
    });

    it('should use default URL if env var not set', () => {
      expect(API_BASE_URL).toBeDefined();
      expect(typeof API_BASE_URL).toBe('string');
    });
  });

  describe('API_ENDPOINTS', () => {
    it('should have authentication endpoints', () => {
      expect(API_ENDPOINTS.AUTH.SIGNUP).toBe('/api/auth/signup');
      expect(API_ENDPOINTS.AUTH.LOGIN).toBe('/api/auth/login');
      expect(API_ENDPOINTS.AUTH.ME).toBe('/api/auth/me');
    });

    it('should have site endpoints with dynamic IDs', () => {
      const siteId = 'test-site-id';
      expect(API_ENDPOINTS.SITES.GET(siteId)).toBe(`/api/sites/${siteId}`);
      expect(API_ENDPOINTS.SITES.CONNECT(siteId)).toBe(`/api/sites/${siteId}/connect`);
    });

    it('should have project endpoints with dynamic IDs', () => {
      const projectId = 'test-project-id';
      expect(API_ENDPOINTS.PROJECTS.GET(projectId)).toBe(`/api/projects/${projectId}`);
      expect(API_ENDPOINTS.PROJECTS.UPDATE(projectId)).toBe(`/api/projects/${projectId}`);
    });

    it('should have all required endpoint categories', () => {
      expect(API_ENDPOINTS.AUTH).toBeDefined();
      expect(API_ENDPOINTS.TENANTS).toBeDefined();
      expect(API_ENDPOINTS.PROJECTS).toBeDefined();
      expect(API_ENDPOINTS.SITES).toBeDefined();
      expect(API_ENDPOINTS.INTEGRATIONS).toBeDefined();
      expect(API_ENDPOINTS.DASHBOARD).toBeDefined();
      expect(API_ENDPOINTS.REPORTS).toBeDefined();
      expect(API_ENDPOINTS.INSIGHTS).toBeDefined();
      expect(API_ENDPOINTS.POSTS).toBeDefined();
      expect(API_ENDPOINTS.CAMPAIGNS).toBeDefined();
      expect(API_ENDPOINTS.EXECUTIONS).toBeDefined();
      expect(API_ENDPOINTS.TASKS).toBeDefined();
    });
  });
});

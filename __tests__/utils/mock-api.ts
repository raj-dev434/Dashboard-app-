/**
 * Mock API utilities for testing
 */

export interface MockApiResponse<T = unknown> {
  data: T;
  status: number;
  statusText: string;
}

export function createMockResponse<T>(data: T, status = 200): MockApiResponse<T> {
  return {
    data,
    status,
    statusText: status === 200 ? 'OK' : 'Error',
  };
}

export function createMockPaginatedResponse<T>(
  items: T[],
  page = 1,
  limit = 20,
  total?: number
) {
  const totalItems = total ?? items.length;
  return {
    data: items,
    pagination: {
      page,
      limit,
      total: totalItems,
      total_pages: Math.ceil(totalItems / limit),
    },
  };
}

export function createMockErrorResponse(message: string, code = 'ERROR', status = 400) {
  return {
    error: {
      code,
      message,
    },
    status,
    statusText: 'Error',
  };
}

// Common mock data factories
export const mockFactories = {
  site: (overrides = {}) => ({
    id: 'site-1',
    domain: 'example.com',
    url: 'https://example.com',
    status: 'connected',
    health_score: 95,
    created_at: new Date().toISOString(),
    ...overrides,
  }),
  post: (overrides = {}) => ({
    id: 'post-1',
    title: 'Test Post',
    content: 'Test content',
    status: 'draft',
    created_at: new Date().toISOString(),
    ...overrides,
  }),
  insight: (overrides = {}) => ({
    id: 'insight-1',
    title: 'Test Insight',
    description: 'Test description',
    priority: 'high',
    status: 'pending',
    created_at: new Date().toISOString(),
    ...overrides,
  }),
  report: (overrides = {}) => ({
    id: 'report-1',
    type: 'weekly',
    site_id: 'site-1',
    status: 'completed',
    date_range: {
      start: new Date().toISOString(),
      end: new Date().toISOString(),
    },
    generated_at: new Date().toISOString(),
    ...overrides,
  }),
  campaign: (overrides = {}) => ({
    id: 'campaign-1',
    name: 'Test Campaign',
    site_id: 'site-1',
    status: 'active',
    total_keywords: 10,
    posts_generated: 5,
    posts_published: 2,
    created_at: new Date().toISOString(),
    ...overrides,
  }),
};

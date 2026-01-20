/**
 * API Configuration
 * 
 * Configuration for API client - NO database connection here!
 */

export const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_URL || 'https://api.westwp.com';

export const API_ENDPOINTS = {
  // Authentication
  AUTH: {
    SIGNUP: '/api/auth/signup',
    LOGIN: '/api/auth/login',
    LOGOUT: '/api/auth/logout',
    REFRESH_TOKEN: '/api/auth/refresh-token',
    VERIFY_EMAIL: '/api/auth/verify-email',
    RESEND_VERIFICATION: '/api/auth/resend-verification',
    RESET_PASSWORD_REQUEST: '/api/auth/reset-password/request',
    RESET_PASSWORD: '/api/auth/reset-password',
    CHANGE_PASSWORD: '/api/auth/change-password',
    ME: '/api/auth/me',
    PROFILE: '/api/auth/profile',
    MFA: {
      ENABLE: '/api/auth/mfa/enable',
      DISABLE: '/api/auth/mfa/disable',
      VERIFY: '/api/auth/mfa/verify',
      BACKUP_CODES: '/api/auth/mfa/backup-codes',
      REGENERATE_BACKUP_CODES: '/api/auth/mfa/regenerate-backup-codes',
    },
    SESSIONS: '/api/auth/sessions',
    SECURITY_EVENTS: '/api/auth/security-events',
  },

  // Tenants
  TENANTS: {
    ME: '/api/tenants/me',
    UPDATE: '/api/tenants/me',
  },

  // Projects
  PROJECTS: {
    LIST: '/api/projects',
    CREATE: '/api/projects',
    GET: (id: string) => `/api/projects/${id}`,
    UPDATE: (id: string) => `/api/projects/${id}`,
    DELETE: (id: string) => `/api/projects/${id}`,
  },

  // Sites
  SITES: {
    LIST: '/api/sites',
    CREATE: '/api/sites',
    GET: (id: string) => `/api/sites/${id}`,
    UPDATE: (id: string) => `/api/sites/${id}`,
    DELETE: (id: string) => `/api/sites/${id}`,
    CONNECT: (id: string) => `/api/sites/${id}/connect`,
    TEST_CONNECTION: (id: string) => `/api/sites/${id}/test-connection`,
    ANALYTICS: (id: string) => `/api/sites/${id}/analytics`,
  },

  // Integrations
  INTEGRATIONS: {
    AVAILABLE: '/api/integrations/available',
    LIST: '/api/integrations',
    CONNECT_OAUTH: (id: string) => `/api/integrations/${id}/connect/oauth`,
    CONNECT_OAUTH_CALLBACK: (id: string) => `/api/integrations/${id}/connect/oauth/callback`,
    CONNECT_API_KEY: (id: string) => `/api/integrations/${id}/connect/api-key`,
    TEST: (id: string) => `/api/integrations/${id}/test`,
    STATUS: (id: string) => `/api/integrations/${id}/status`,
    DELETE: (id: string) => `/api/integrations/${id}`,
  },

  // Dashboard
  DASHBOARD: {
    OVERVIEW: '/api/dashboard/overview',
  },

  // Notifications
  NOTIFICATIONS: {
    LIST: '/api/notifications',
    GET: (id: string) => `/api/notifications/${id}`,
    MARK_READ: '/api/notifications/mark-read',
    MARK_UNREAD: '/api/notifications/mark-unread',
    DELETE: (id: string) => `/api/notifications/${id}`,
    PREFERENCES: '/api/notifications/preferences',
    UNREAD_COUNT: '/api/notifications/unread-count',
  },

  // Reports
  REPORTS: {
    LIST: '/api/reports',
    GET: (id: string) => `/api/reports/${id}`,
    GENERATE: '/api/reports/generate',
    EXPORT: (id: string) => `/api/reports/${id}/export`,
    PREVIEW_EMAIL: (id: string) => `/api/reports/${id}/preview-email`,
    SEND_TEST_EMAIL: (id: string) => `/api/reports/${id}/send-test-email`,
  },

  // Insights
  INSIGHTS: {
    LIST: '/api/insights',
    GET: (id: string) => `/api/insights/${id}`,
    APPROVE: (id: string) => `/api/insights/${id}/approve`,
    REJECT: (id: string) => `/api/insights/${id}/reject`,
    UPDATE_NOTES: (id: string) => `/api/insights/${id}/notes`,
  },

  // Content (Posts)
  POSTS: {
    LIST: (siteId: string) => `/api/sites/${siteId}/posts`,
    GET: (id: string) => `/api/posts/${id}`,
    CREATE_MANUAL: (siteId: string) => `/api/sites/${siteId}/posts/manual`,
    CREATE_AI: (siteId: string) => `/api/sites/${siteId}/posts/ai`,
    UPDATE: (id: string) => `/api/posts/${id}`,
    DELETE: (id: string) => `/api/posts/${id}`,
    PUBLISH: (id: string) => `/api/posts/${id}/publish`,
    SCHEDULE: (id: string) => `/api/posts/${id}/schedule`,
    GENERATION_STATUS: (id: string) => `/api/posts/${id}/generation-status`,
    GENERATED_CONTENT: (id: string) => `/api/posts/${id}/generated-content`,
  },

  // Campaigns
  CAMPAIGNS: {
    LIST: '/api/campaigns',
    CREATE: '/api/campaigns',
    GET: (id: string) => `/api/campaigns/${id}`,
    POSTS: (id: string) => `/api/campaigns/${id}/posts`,
    BATCH_APPROVE: (id: string) => `/api/campaigns/${id}/posts/batch-approve`,
  },

  // Executions
  EXECUTIONS: {
    LIST: '/api/executions',
    GET: (id: string) => `/api/executions/${id}`,
    LOGS: (id: string) => `/api/executions/${id}/logs`,
    RETRY: (id: string) => `/api/executions/${id}/retry`,
  },

  // Tasks
  TASKS: {
    LIST: '/api/tasks',
    UPDATE_STATUS: (id: string) => `/api/tasks/${id}/status`,
    UPDATE_NOTES: (id: string) => `/api/tasks/${id}/notes`,
  },

  // Alerts
  ALERTS: {
    LIST: '/api/alerts',
    CREATE: '/api/alerts',
    GET: (id: string) => `/api/alerts/${id}`,
    UPDATE: (id: string) => `/api/alerts/${id}`,
    DELETE: (id: string) => `/api/alerts/${id}`,
    ENABLE: (id: string) => `/api/alerts/${id}/enable`,
    DISABLE: (id: string) => `/api/alerts/${id}/disable`,
    HISTORY: (id: string) => `/api/alerts/${id}/history`,
    TEST: (id: string) => `/api/alerts/${id}/test`,
  },

  // Xapplets
  XAPPLETS: {
    CONNECTION: {
      GET: '/api/xapplets/connection',
      CREATE: '/api/xapplets/connection',
      UPDATE: '/api/xapplets/connection',
      DELETE: '/api/xapplets/connection',
      TEST: '/api/xapplets/connection/test',
    },
    WORKFLOWS: {
      LIST: '/api/xapplets/workflows',
      GET: (id: string) => `/api/xapplets/workflows/${id}`,
      EXECUTE: (id: string) => `/api/xapplets/workflows/${id}/execute`,
      ENABLE: (id: string) => `/api/xapplets/workflows/${id}/enable`,
      DISABLE: (id: string) => `/api/xapplets/workflows/${id}/disable`,
      EXECUTIONS: (id: string) => `/api/xapplets/workflows/${id}/executions`,
    },
  },

  // Analytics
  ANALYTICS: {
    OVERVIEW: (siteId?: string) => siteId ? `/api/sites/${siteId}/analytics/overview` : '/api/analytics/overview',
    CORE_WEB_VITALS: (siteId?: string) => siteId ? `/api/sites/${siteId}/analytics/core-web-vitals` : '/api/analytics/core-web-vitals',
    PERFORMANCE: (siteId?: string) => siteId ? `/api/sites/${siteId}/analytics/performance` : '/api/analytics/performance',
    TRAFFIC: (siteId?: string) => siteId ? `/api/sites/${siteId}/analytics/traffic` : '/api/analytics/traffic',
    PERFORMANCE_CHART: (siteId?: string) => siteId ? `/api/sites/${siteId}/analytics/performance/chart` : '/api/analytics/performance/chart',
    TRAFFIC_CHART: (siteId?: string) => siteId ? `/api/sites/${siteId}/analytics/traffic/chart` : '/api/analytics/traffic/chart',
  },

  // SEO
  SEO: {
    OVERVIEW: (siteId?: string) => siteId ? `/api/sites/${siteId}/seo/overview` : '/api/seo/overview',
    KEYWORDS: (siteId?: string) => siteId ? `/api/sites/${siteId}/seo/keywords` : '/api/seo/keywords',
    VISIBILITY: (siteId?: string) => siteId ? `/api/sites/${siteId}/seo/visibility` : '/api/seo/visibility',
    VISIBILITY_CHART: (siteId?: string) => siteId ? `/api/sites/${siteId}/seo/visibility/chart` : '/api/seo/visibility/chart',
    TECHNICAL_ISSUES: (siteId?: string) => siteId ? `/api/sites/${siteId}/seo/technical-issues` : '/api/seo/technical-issues',
    SCORE: (siteId?: string) => siteId ? `/api/sites/${siteId}/seo/score` : '/api/seo/score',
  },

  // Webhooks
  WEBHOOKS: {
    LIST: '/api/webhooks',
    CREATE: '/api/webhooks',
    GET: (id: string) => `/api/webhooks/${id}`,
    UPDATE: (id: string) => `/api/webhooks/${id}`,
    DELETE: (id: string) => `/api/webhooks/${id}`,
    ENABLE: (id: string) => `/api/webhooks/${id}/enable`,
    DISABLE: (id: string) => `/api/webhooks/${id}/disable`,
    TEST: (id: string) => `/api/webhooks/${id}/test`,
    LOGS: (id: string) => `/api/webhooks/${id}/logs`,
    RETRY: (id: string, deliveryId: string) => `/api/webhooks/${id}/deliveries/${deliveryId}/retry`,
  },

  // Billing
  BILLING: {
    OVERVIEW: '/api/billing/overview',
    PLANS: '/api/billing/plans',
    CURRENT_PLAN: '/api/billing/current-plan',
    USAGE: '/api/billing/usage',
    INVOICES: '/api/billing/invoices',
    INVOICE: (id: string) => `/api/billing/invoices/${id}`,
    INVOICE_DOWNLOAD: (id: string) => `/api/billing/invoices/${id}/download`,
    PAYMENT_METHODS: '/api/billing/payment-methods',
    PAYMENT_METHOD: (id: string) => `/api/billing/payment-methods/${id}`,
    SET_DEFAULT_PAYMENT_METHOD: (id: string) => `/api/billing/payment-methods/${id}/set-default`,
    DELETE_PAYMENT_METHOD: (id: string) => `/api/billing/payment-methods/${id}`,
    UPGRADE: '/api/billing/upgrade',
    DOWNGRADE: '/api/billing/downgrade',
    CANCEL: '/api/billing/cancel',
    RESUME: '/api/billing/resume',
  },
} as const;

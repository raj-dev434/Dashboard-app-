/**
 * API Type Definitions
 * 
 * These types are based on the API requirements document.
 * In production, these should be generated from OpenAPI/Swagger spec.
 */

// Authentication Types
export interface SignupRequest {
  email: string;
  password: string;
  name: string;
  tenant_name?: string;
}

export interface SignupResponse {
  user: User;
  tenant: Tenant;
  access_token: string;
  refresh_token: string;
}

export interface LoginRequest {
  email: string;
  password: string;
}

export interface LoginResponse {
  user: User;
  access_token: string;
  refresh_token: string;
  expires_in: number;
}

export interface RefreshTokenRequest {
  refresh_token: string;
}

export interface RefreshTokenResponse {
  access_token: string;
  refresh_token: string;
  expires_in: number;
}

// User Types
export interface User {
  id: string;
  email: string;
  name: string;
  email_verified: boolean;
  mfa_enabled: boolean;
  tenant_id: string;
  tenant?: Tenant;
  roles?: string[];
  created_at: string;
}

export interface UpdateProfileRequest {
  name?: string;
  preferences?: UserPreferences;
}

export interface UserPreferences {
  language?: string;
  timezone?: string;
  notifications?: {
    email?: boolean;
    push?: boolean;
  };
}

// Tenant Types
export interface Tenant {
  id: string;
  name: string;
  subscription_plan: string;
  subscription_status: string;
  settings?: TenantSettings;
  created_at: string;
}

export interface TenantSettings {
  language?: string;
  timezone?: string;
  report_frequency?: string;
  email_notifications?: boolean;
}

export interface UpdateTenantRequest {
  name?: string;
  settings?: TenantSettings;
}

// Project Types
export interface Project {
  id: string;
  name: string;
  description?: string;
  site_count?: number;
  sites?: Site[];
  created_at: string;
}

export interface CreateProjectRequest {
  name: string;
  description?: string;
}

export interface UpdateProjectRequest {
  name?: string;
  description?: string;
}

// Site Types
export interface Site {
  id: string;
  domain: string;
  url: string;
  project_id?: string;
  project_name?: string;
  status: 'connected' | 'disconnected' | 'error' | 'pending';
  connection_method?: 'plugin' | 'api_key' | 'oauth' | 'manual';
  health?: SiteHealth;
  settings?: SiteSettings;
  last_sync_at?: string;
  created_at: string;
}

export interface SiteHealth {
  score: number;
  wordpress_version?: string;
  plugins?: Plugin[];
  themes?: Theme[];
  last_check?: string;
}

export interface Plugin {
  name: string;
  version: string;
  status: 'active' | 'inactive' | 'update_available';
}

export interface Theme {
  name: string;
  version: string;
  status: 'active' | 'inactive' | 'update_available';
}

export interface SiteSettings {
  timezone?: string;
  language?: string;
  report_frequency?: string;
}

export interface CreateSiteRequest {
  domain: string;
  url: string;
  project_id?: string;
  connection_method: 'plugin' | 'api_key' | 'oauth' | 'manual';
}

export interface ConnectSiteRequest {
  api_key?: string;
  api_secret?: string;
  username?: string;
  application_password?: string;
}

// Integration Types
export interface Integration {
  id: string;
  integration_id: string;
  name: string;
  site_id?: string;
  site_domain?: string;
  status: 'connected' | 'disconnected' | 'error';
  last_sync_at?: string;
  error_message?: string;
  connected_at?: string;
}

export interface AvailableIntegration {
  id: string;
  name: string;
  description: string;
  type: 'oauth' | 'api_key';
  icon?: string;
  category: string;
  connected: boolean;
  connected_at?: string;
}

// Dashboard Types
export interface DashboardOverview {
  kpis: {
    total_sites: number;
    active_sites: number;
    total_posts: number;
    pending_insights: number;
    executions_pending: number;
  };
  recent_reports: Report[];
  recent_insights: Insight[];
  activity_feed: Activity[];
}

export interface Activity {
  id: string;
  type: string;
  message: string;
  timestamp: string;
}

// Report Types
export interface Report {
  id: string;
  type: 'weekly' | 'monthly' | 'custom';
  site_id: string;
  site_domain?: string;
  language?: 'en' | 'nl' | 'fr';
  date_range: {
    start: string;
    end: string;
  };
  status: 'completed' | 'generating' | 'failed';
  generated_at?: string;
  created_at?: string;
  summary?: {
    traffic_change?: number;
    rankings_change?: number;
    insights_count?: number;
  };
}

export interface GenerateReportRequest {
  site_id: string;
  type: 'weekly' | 'monthly' | 'custom';
  date_range?: {
    start: string;
    end: string;
  };
}

// Insight Types
export interface Insight {
  id: string;
  title: string;
  description: string;
  priority: 'high' | 'medium' | 'low';
  status: 'pending' | 'approved' | 'rejected' | 'executed';
  site_id: string;
  site_domain?: string;
  category: string;
  evidence?: InsightEvidence;
  suggested_actions?: SuggestedAction[];
  notes?: string;
  created_at: string;
  updated_at: string;
}

export interface InsightEvidence {
  keywords?: string[];
  search_volume?: number;
  competition?: string;
  current_ranking?: number | null;
  related_content?: Array<{
    url: string;
    title: string;
  }>;
}

export interface SuggestedAction {
  type: string;
  title: string;
  priority: 'high' | 'medium' | 'low';
}

export interface ApproveInsightRequest {
  action_ids?: string[];
  notes?: string;
}

export interface RejectInsightRequest {
  reason?: string;
}

// Post Types
export interface Post {
  id: string;
  title: string;
  content: string;
  excerpt?: string;
  seo?: PostSEO;
  status: 'draft' | 'published' | 'scheduled';
  site_id: string;
  site_domain?: string;
  author?: string;
  wordpress_post_id?: number;
  wordpress_url?: string;
  created_at: string;
  updated_at?: string;
  published_at?: string;
  scheduled_at?: string;
}

export interface PostSEO {
  meta_title?: string;
  meta_description?: string;
  keywords?: string[];
}

export interface CreatePostRequest {
  title: string;
  content: string;
  excerpt?: string;
  seo?: PostSEO;
  status?: 'draft' | 'publish';
  categories?: string[];
  tags?: string[];
  featured_image_url?: string;
  scheduled_at?: string;
}

export interface GenerateAIPostRequest {
  topic: string;
  goal: 'topical_authority' | 'seo_optimization' | 'engagement';
  tone: 'professional' | 'casual' | 'technical';
  language: 'en' | 'nl' | 'fr';
  target_keywords?: string[];
  options?: {
    include_headings?: boolean;
    include_faqs?: boolean;
    include_citations?: boolean;
    word_count?: number;
  };
}

// Pagination Types
export interface PaginatedResponse<T> {
  data: T[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    total_pages: number;
  };
}

// Notification Types
export interface Notification {
  id: string;
  type: 'info' | 'success' | 'warning' | 'error' | 'system';
  title: string;
  message: string;
  read: boolean;
  created_at: string;
  read_at?: string;
  action_url?: string;
  action_label?: string;
  metadata?: Record<string, unknown>;
}

export interface NotificationPreferences {
  email: boolean;
  push: boolean;
  in_app: boolean;
  types: {
    info: boolean;
    success: boolean;
    warning: boolean;
    error: boolean;
    system: boolean;
  };
}

export interface MarkNotificationsReadRequest {
  notification_ids?: string[];
  mark_all?: boolean;
}

// Alert Types
export interface Alert {
  id: string;
  name: string;
  description?: string;
  type: 'site_health' | 'performance' | 'seo' | 'security';
  severity: 'info' | 'warning' | 'critical';
  enabled: boolean;
  site_id?: string;
  site_domain?: string;
  conditions: AlertCondition[];
  threshold?: number;
  channels: AlertChannel[];
  frequency: 'immediate' | 'daily' | 'weekly';
  last_triggered?: string;
  trigger_count: number;
  created_at: string;
  updated_at: string;
}

export interface AlertCondition {
  metric: string;
  operator: 'gt' | 'lt' | 'eq' | 'gte' | 'lte';
  value: number | string;
}

export interface AlertChannel {
  type: 'email' | 'in_app' | 'webhook' | 'slack';
  enabled: boolean;
  config?: Record<string, unknown>;
}

export interface CreateAlertRequest {
  name: string;
  description?: string;
  type: 'site_health' | 'performance' | 'seo' | 'security';
  severity: 'info' | 'warning' | 'critical';
  site_id?: string;
  conditions: AlertCondition[];
  threshold?: number;
  channels: AlertChannel[];
  frequency: 'immediate' | 'daily' | 'weekly';
}

export interface UpdateAlertRequest extends Partial<CreateAlertRequest> {
  enabled?: boolean;
}

export interface AlertHistory {
  id: string;
  alert_id: string;
  alert_name?: string;
  triggered_at: string;
  severity: 'info' | 'warning' | 'critical';
  message: string;
  resolved_at?: string;
  metadata?: Record<string, unknown>;
}

// Xapplets Types
export interface XappletsConnection {
  id: string;
  name: string;
  url: string;
  api_key?: string;
  status: 'connected' | 'disconnected' | 'error';
  last_sync_at?: string;
  error_message?: string;
  connected_at?: string;
}

export interface XappletsWorkflow {
  id: string;
  name: string;
  description?: string;
  type: 'data_collection' | 'alert' | 'report_generation' | 'event_driven' | 'custom';
  enabled: boolean;
  status: 'active' | 'inactive' | 'error';
  last_executed?: string;
  execution_count: number;
  success_count: number;
  failure_count: number;
  trigger_config?: WorkflowTriggerConfig;
  created_at: string;
  updated_at: string;
}

export interface WorkflowTriggerConfig {
  type: 'cron' | 'webhook' | 'manual' | 'event';
  schedule?: string; // Cron expression
  webhook_url?: string;
  event_types?: string[];
}

export interface CreateXappletsConnectionRequest {
  name: string;
  url: string;
  api_key?: string;
}

export interface UpdateXappletsConnectionRequest extends Partial<CreateXappletsConnectionRequest> {}

export interface WorkflowExecution {
  id: string;
  workflow_id: string;
  workflow_name?: string;
  status: 'running' | 'completed' | 'failed' | 'cancelled';
  started_at: string;
  completed_at?: string;
  duration_ms?: number;
  error_message?: string;
  result?: Record<string, unknown>;
}

// Analytics Types
export interface CoreWebVitals {
  lcp: number; // Largest Contentful Paint (ms)
  fid: number; // First Input Delay (ms)
  cls: number; // Cumulative Layout Shift
  inp: number; // Interaction to Next Paint (ms)
  fcp?: number; // First Contentful Paint (ms)
  ttfb?: number; // Time to First Byte (ms)
  measured_at: string;
  device_type?: 'mobile' | 'desktop';
}

export interface PerformanceMetrics {
  page_load_time: number;
  ttfb: number;
  dom_content_loaded: number;
  fully_loaded: number;
  resource_count: number;
  total_size_bytes: number;
  measured_at: string;
  device_type?: 'mobile' | 'desktop';
}

export interface TrafficMetrics {
  sessions: number;
  pageviews: number;
  unique_visitors: number;
  bounce_rate: number;
  avg_session_duration: number;
  date: string;
}

export interface AnalyticsOverview {
  core_web_vitals: CoreWebVitals;
  performance: PerformanceMetrics;
  traffic: TrafficMetrics;
  trends: {
    lcp_trend: 'up' | 'down' | 'stable';
    traffic_trend: 'up' | 'down' | 'stable';
    performance_trend: 'up' | 'down' | 'stable';
  };
}

export interface PerformanceChartData {
  timestamp: string;
  value: number;
  device_type?: 'mobile' | 'desktop';
}

// SEO Types
export interface KeywordRanking {
  keyword: string;
  current_ranking: number | null;
  previous_ranking: number | null;
  search_volume: number;
  competition: string;
  url?: string;
  change: number; // Positive = improved, negative = dropped
  trend: 'up' | 'down' | 'stable';
}

export interface SEOMetrics {
  overall_score: number;
  technical_score: number;
  content_score: number;
  authority_score: number;
  measured_at: string;
}

export interface SearchVisibility {
  total_keywords: number;
  ranking_keywords: number;
  top_10_keywords: number;
  top_3_keywords: number;
  avg_position: number;
  visibility_score: number;
  date: string;
}

export interface SEOOverview {
  seo_metrics: SEOMetrics;
  search_visibility: SearchVisibility;
  top_keywords: KeywordRanking[];
  trends: {
    visibility_trend: 'up' | 'down' | 'stable';
    ranking_trend: 'up' | 'down' | 'stable';
    score_trend: 'up' | 'down' | 'stable';
  };
}

export interface TechnicalSEOIssue {
  id: string;
  type: 'error' | 'warning' | 'info';
  category: 'crawlability' | 'indexability' | 'mobile' | 'speed' | 'security';
  title: string;
  description: string;
  affected_urls: string[];
  severity: 'critical' | 'high' | 'medium' | 'low';
  detected_at: string;
}

// Webhook Types
export interface Webhook {
  id: string;
  name: string;
  url: string;
  method: 'POST' | 'PUT';
  events: string[];
  enabled: boolean;
  secret?: string;
  headers?: Record<string, string>;
  payload_format?: 'json' | 'xml';
  site_id?: string;
  site_domain?: string;
  success_count: number;
  failure_count: number;
  last_triggered?: string;
  created_at: string;
  updated_at: string;
}

export interface CreateWebhookRequest {
  name: string;
  url: string;
  method?: 'POST' | 'PUT';
  events: string[];
  secret?: string;
  headers?: Record<string, string>;
  payload_format?: 'json' | 'xml';
  site_id?: string;
}

export interface UpdateWebhookRequest extends Partial<CreateWebhookRequest> {
  enabled?: boolean;
}

export interface WebhookDelivery {
  id: string;
  webhook_id: string;
  event: string;
  status: 'pending' | 'success' | 'failed';
  status_code?: number;
  response_body?: string;
  error_message?: string;
  attempted_at: string;
  completed_at?: string;
  retry_count: number;
}

export interface WebhookTestRequest {
  event?: string;
  payload?: Record<string, unknown>;
}

export interface WebhookTestResponse {
  success: boolean;
  status_code?: number;
  response_body?: string;
  error_message?: string;
  duration_ms: number;
}

// Billing Types
export interface SubscriptionPlan {
  id: string;
  name: string;
  display_name: string;
  description: string;
  price: number;
  currency: string;
  interval: 'month' | 'year';
  features: string[];
  limits: {
    sites: number;
    ai_credits: number;
    integrations: number;
    storage_gb: number;
    api_calls_per_month: number;
  };
  popular?: boolean;
}

export interface CurrentSubscription {
  plan_id: string;
  plan_name: string;
  status: 'active' | 'past_due' | 'canceled' | 'trialing' | 'incomplete';
  current_period_start: string;
  current_period_end: string;
  cancel_at_period_end: boolean;
  trial_end?: string;
  billing_email?: string;
}

export interface BillingUsage {
  sites: {
    used: number;
    limit: number;
  };
  ai_credits: {
    used: number;
    limit: number;
  };
  integrations: {
    used: number;
    limit: number;
  };
  storage_gb: {
    used: number;
    limit: number;
  };
  api_calls: {
    used: number;
    limit: number;
    reset_date: string;
  };
}

export interface Invoice {
  id: string;
  number: string;
  amount: number;
  currency: string;
  status: 'paid' | 'pending' | 'failed' | 'void';
  created_at: string;
  paid_at?: string;
  period_start: string;
  period_end: string;
  download_url?: string;
}

export interface PaymentMethod {
  id: string;
  type: 'card';
  card: {
    brand: string;
    last4: string;
    exp_month: number;
    exp_year: number;
  };
  is_default: boolean;
}

export interface BillingOverview {
  subscription: CurrentSubscription;
  usage: BillingUsage;
  upcoming_invoice?: {
    amount: number;
    currency: string;
    due_date: string;
  };
}

export interface UpgradeRequest {
  plan_id: string;
  payment_method_id?: string;
}

export interface DowngradeRequest {
  plan_id: string;
  schedule_at?: 'immediate' | 'period_end';
}

// Error Types
export interface ApiErrorResponse {
  error: {
    code: string;
    message: string;
    details?: Record<string, unknown>;
  };
}

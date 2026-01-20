// Global type definitions for the APP service

export interface User {
  id: string;
  email: string;
  name: string;
  email_verified: boolean;
  mfa_enabled: boolean;
  tenant_id: string;
  created_at: string;
}

export interface Tenant {
  id: string;
  name: string;
  subscription_plan: string;
  subscription_status: string;
  created_at: string;
}

// Add more types as needed

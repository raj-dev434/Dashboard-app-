# API Requirements for APP Service

**Document Purpose**: This document lists all API endpoints required by the APP service (`app.westwp.com`) from the API service (`api.westwp.com`). The API Agent should implement these endpoints to enable APP service development.

**Repository**: https://gitlab.com/smackcoders/westwp/app  
**API Repository**: https://gitlab.com/smackcoders/westwp/api  
**Project Manager**: @fenzik  
**Created**: 2026-01-11

## Architecture Context

- **APP Service**: Frontend only (Next.js 15) - **NO database access**
- **API Service**: Backend (NestJS) - **ONLY module with database access**
- **Communication**: All APP → API via REST API (JWT authentication)
- **Database**: Single PostgreSQL database (accessed only by API service)

## Authentication

All endpoints require JWT authentication via `Authorization: Bearer <token>` header.

---

## Phase 1: Foundation APIs (Priority: HIGH)

These APIs are required for Phase 1 development (Weeks 1-8).

### 1. Authentication & User Management

#### 1.1 User Registration
```http
POST /api/auth/signup
Content-Type: application/json

Request:
{
  "email": "user@example.com",
  "password": "securePassword123",
  "name": "John Doe",
  "tenant_name": "My Company" (optional, creates new tenant)
}

Response: 201 Created
{
  "user": {
    "id": "uuid",
    "email": "user@example.com",
    "name": "John Doe",
    "email_verified": false,
    "created_at": "2026-01-11T10:00:00Z"
  },
  "tenant": {
    "id": "uuid",
    "name": "My Company",
    "created_at": "2026-01-11T10:00:00Z"
  },
  "access_token": "jwt_token",
  "refresh_token": "refresh_token"
}
```

#### 1.2 User Login
```http
POST /api/auth/login
Content-Type: application/json

Request:
{
  "email": "user@example.com",
  "password": "securePassword123"
}

Response: 200 OK
{
  "user": {
    "id": "uuid",
    "email": "user@example.com",
    "name": "John Doe",
    "email_verified": true,
    "mfa_enabled": false,
    "tenant_id": "uuid"
  },
  "access_token": "jwt_token",
  "refresh_token": "refresh_token",
  "expires_in": 3600
}
```

#### 1.3 Refresh Token
```http
POST /api/auth/refresh-token
Content-Type: application/json

Request:
{
  "refresh_token": "refresh_token"
}

Response: 200 OK
{
  "access_token": "new_jwt_token",
  "refresh_token": "new_refresh_token",
  "expires_in": 3600
}
```

#### 1.4 Get Current User
```http
GET /api/auth/me
Authorization: Bearer <token>

Response: 200 OK
{
  "id": "uuid",
  "email": "user@example.com",
  "name": "John Doe",
  "email_verified": true,
  "mfa_enabled": false,
  "tenant_id": "uuid",
  "tenant": {
    "id": "uuid",
    "name": "My Company",
    "subscription_plan": "pro",
    "created_at": "2026-01-11T10:00:00Z"
  },
  "roles": ["admin"],
  "created_at": "2026-01-11T10:00:00Z"
}
```

#### 1.5 Update User Profile
```http
PUT /api/auth/profile
Authorization: Bearer <token>
Content-Type: application/json

Request:
{
  "name": "John Updated",
  "preferences": {
    "language": "en",
    "timezone": "UTC",
    "notifications": {
      "email": true,
      "push": false
    }
  }
}

Response: 200 OK
{
  "id": "uuid",
  "email": "user@example.com",
  "name": "John Updated",
  "preferences": { ... },
  "updated_at": "2026-01-11T11:00:00Z"
}
```

#### 1.6 Email Verification
```http
POST /api/auth/verify-email
Content-Type: application/json

Request:
{
  "token": "verification_token"
}

Response: 200 OK
{
  "message": "Email verified successfully",
  "user": { ... }
}
```

#### 1.7 Resend Verification Email
```http
POST /api/auth/resend-verification
Authorization: Bearer <token>

Response: 200 OK
{
  "message": "Verification email sent"
}
```

#### 1.8 Request Password Reset
```http
POST /api/auth/reset-password/request
Content-Type: application/json

Request:
{
  "email": "user@example.com"
}

Response: 200 OK
{
  "message": "Password reset email sent"
}
```

#### 1.9 Reset Password
```http
POST /api/auth/reset-password
Content-Type: application/json

Request:
{
  "token": "reset_token",
  "password": "newPassword123"
}

Response: 200 OK
{
  "message": "Password reset successfully"
}
```

#### 1.10 Change Password
```http
POST /api/auth/change-password
Authorization: Bearer <token>
Content-Type: application/json

Request:
{
  "current_password": "oldPassword123",
  "new_password": "newPassword123"
}

Response: 200 OK
{
  "message": "Password changed successfully"
}
```

#### 1.11 MFA - Enable
```http
POST /api/auth/mfa/enable
Authorization: Bearer <token>

Response: 200 OK
{
  "secret": "MFA_SECRET",
  "qr_code": "data:image/png;base64,...",
  "backup_codes": ["code1", "code2", ...]
}
```

#### 1.12 MFA - Verify & Complete Setup
```http
POST /api/auth/mfa/verify
Authorization: Bearer <token>
Content-Type: application/json

Request:
{
  "code": "123456"
}

Response: 200 OK
{
  "message": "MFA enabled successfully",
  "backup_codes": ["code1", "code2", ...]
}
```

#### 1.13 MFA - Disable
```http
POST /api/auth/mfa/disable
Authorization: Bearer <token>
Content-Type: application/json

Request:
{
  "password": "userPassword123"
}

Response: 200 OK
{
  "message": "MFA disabled successfully"
}
```

#### 1.14 Logout
```http
POST /api/auth/logout
Authorization: Bearer <token>

Response: 200 OK
{
  "message": "Logged out successfully"
}
```

### 2. Tenant & Project Management

#### 2.1 Get Current Tenant
```http
GET /api/tenants/me
Authorization: Bearer <token>

Response: 200 OK
{
  "id": "uuid",
  "name": "My Company",
  "subscription_plan": "pro",
  "subscription_status": "active",
  "created_at": "2026-01-11T10:00:00Z",
  "settings": {
    "language": "en",
    "timezone": "UTC",
    "report_frequency": "weekly",
    "email_notifications": true
  }
}
```

#### 2.2 Update Tenant Settings
```http
PUT /api/tenants/me
Authorization: Bearer <token>
Content-Type: application/json

Request:
{
  "name": "Updated Company Name",
  "settings": {
    "language": "nl",
    "timezone": "Europe/Amsterdam",
    "report_frequency": "monthly",
    "email_notifications": false
  }
}

Response: 200 OK
{
  "id": "uuid",
  "name": "Updated Company Name",
  "settings": { ... },
  "updated_at": "2026-01-11T11:00:00Z"
}
```

#### 2.3 Get Projects
```http
GET /api/projects
Authorization: Bearer <token>
Query Params: ?page=1&limit=20&search=keyword

Response: 200 OK
{
  "data": [
    {
      "id": "uuid",
      "name": "Client Project 1",
      "description": "Project description",
      "site_count": 3,
      "created_at": "2026-01-11T10:00:00Z"
    }
  ],
  "pagination": {
    "page": 1,
    "limit": 20,
    "total": 5,
    "total_pages": 1
  }
}
```

#### 2.4 Create Project
```http
POST /api/projects
Authorization: Bearer <token>
Content-Type: application/json

Request:
{
  "name": "New Project",
  "description": "Project description" (optional)
}

Response: 201 Created
{
  "id": "uuid",
  "name": "New Project",
  "description": "Project description",
  "site_count": 0,
  "created_at": "2026-01-11T10:00:00Z"
}
```

#### 2.5 Get Project
```http
GET /api/projects/:id
Authorization: Bearer <token>

Response: 200 OK
{
  "id": "uuid",
  "name": "Project Name",
  "description": "Description",
  "site_count": 3,
  "sites": [
    {
      "id": "uuid",
      "domain": "example.com",
      "status": "connected"
    }
  ],
  "created_at": "2026-01-11T10:00:00Z"
}
```

#### 2.6 Update Project
```http
PUT /api/projects/:id
Authorization: Bearer <token>
Content-Type: application/json

Request:
{
  "name": "Updated Project Name",
  "description": "Updated description"
}

Response: 200 OK
{
  "id": "uuid",
  "name": "Updated Project Name",
  "updated_at": "2026-01-11T11:00:00Z"
}
```

#### 2.7 Delete Project
```http
DELETE /api/projects/:id
Authorization: Bearer <token>

Response: 200 OK
{
  "message": "Project deleted successfully"
}
```

### 3. Site Management

#### 3.1 Get Sites
```http
GET /api/sites
Authorization: Bearer <token>
Query Params: ?project_id=uuid&page=1&limit=20&status=connected

Response: 200 OK
{
  "data": [
    {
      "id": "uuid",
      "domain": "example.com",
      "url": "https://example.com",
      "project_id": "uuid",
      "project_name": "Project Name",
      "status": "connected" | "disconnected" | "error",
      "connection_method": "plugin" | "api_key" | "oauth" | "manual",
      "health_score": 95,
      "wordpress_version": "6.4.2",
      "last_sync_at": "2026-01-11T10:00:00Z",
      "created_at": "2026-01-11T10:00:00Z"
    }
  ],
  "pagination": { ... }
}
```

#### 3.2 Get Site
```http
GET /api/sites/:id
Authorization: Bearer <token>

Response: 200 OK
{
  "id": "uuid",
  "domain": "example.com",
  "url": "https://example.com",
  "project_id": "uuid",
  "status": "connected",
  "connection_method": "plugin",
  "health": {
    "score": 95,
    "wordpress_version": "6.4.2",
    "plugins": [
      {
        "name": "Plugin Name",
        "version": "1.0.0",
        "status": "active" | "inactive" | "update_available"
      }
    ],
    "themes": [ ... ],
    "last_check": "2026-01-11T10:00:00Z"
  },
  "settings": {
    "timezone": "UTC",
    "language": "en",
    "report_frequency": "weekly"
  },
  "created_at": "2026-01-11T10:00:00Z"
}
```

#### 3.3 Create Site (Start Connection)
```http
POST /api/sites
Authorization: Bearer <token>
Content-Type: application/json

Request:
{
  "domain": "example.com",
  "url": "https://example.com",
  "project_id": "uuid",
  "connection_method": "plugin" | "api_key" | "oauth" | "manual"
}

Response: 201 Created
{
  "id": "uuid",
  "domain": "example.com",
  "url": "https://example.com",
  "status": "pending",
  "connection_method": "plugin",
  "connection_instructions": {
    "method": "plugin",
    "steps": [
      "Install WestWP plugin",
      "Generate API key",
      "Enter API key below"
    ],
    "api_key_placeholder": "Enter API key from plugin"
  },
  "created_at": "2026-01-11T10:00:00Z"
}
```

#### 3.4 Complete Site Connection
```http
POST /api/sites/:id/connect
Authorization: Bearer <token>
Content-Type: application/json

Request (for plugin method):
{
  "api_key": "plugin_generated_key",
  "api_secret": "plugin_generated_secret"
}

Request (for API key method):
{
  "username": "wp_username",
  "application_password": "wp_app_password"
}

Response: 200 OK
{
  "id": "uuid",
  "status": "connected",
  "health": {
    "score": 95,
    "wordpress_version": "6.4.2",
    "last_check": "2026-01-11T10:00:00Z"
  },
  "connected_at": "2026-01-11T10:00:00Z"
}
```

#### 3.5 Test Site Connection
```http
POST /api/sites/:id/test-connection
Authorization: Bearer <token>

Response: 200 OK
{
  "status": "success" | "failed",
  "message": "Connection successful",
  "health": {
    "score": 95,
    "wordpress_version": "6.4.2"
  }
}
```

#### 3.6 Update Site Settings
```http
PUT /api/sites/:id
Authorization: Bearer <token>
Content-Type: application/json

Request:
{
  "project_id": "uuid" (optional),
  "settings": {
    "timezone": "UTC",
    "language": "en",
    "report_frequency": "weekly"
  }
}

Response: 200 OK
{
  "id": "uuid",
  "settings": { ... },
  "updated_at": "2026-01-11T11:00:00Z"
}
```

#### 3.7 Disconnect Site
```http
DELETE /api/sites/:id
Authorization: Bearer <token>

Response: 200 OK
{
  "message": "Site disconnected successfully"
}
```

### 4. Integration Management

#### 4.1 Get Available Integrations
```http
GET /api/integrations/available
Authorization: Bearer <token>

Response: 200 OK
{
  "data": [
    {
      "id": "google_search_console",
      "name": "Google Search Console",
      "description": "Connect your Google Search Console account",
      "type": "oauth",
      "icon": "https://...",
      "category": "analytics",
      "connected": false
    },
    {
      "id": "google_analytics",
      "name": "Google Analytics 4",
      "description": "Connect your GA4 property",
      "type": "oauth",
      "icon": "https://...",
      "category": "analytics",
      "connected": true,
      "connected_at": "2026-01-11T10:00:00Z"
    }
  ]
}
```

#### 4.2 Get Connected Integrations
```http
GET /api/integrations
Authorization: Bearer <token>
Query Params: ?site_id=uuid

Response: 200 OK
{
  "data": [
    {
      "id": "uuid",
      "integration_id": "google_analytics",
      "name": "Google Analytics 4",
      "site_id": "uuid",
      "site_domain": "example.com",
      "status": "connected" | "disconnected" | "error",
      "last_sync_at": "2026-01-11T10:00:00Z",
      "error_message": null,
      "connected_at": "2026-01-11T10:00:00Z"
    }
  ]
}
```

#### 4.3 Initiate OAuth Connection
```http
POST /api/integrations/:integration_id/connect/oauth
Authorization: Bearer <token>
Content-Type: application/json

Request:
{
  "site_id": "uuid" (optional, for site-specific integration),
  "redirect_uri": "https://app.westwp.com/integrations/callback"
}

Response: 200 OK
{
  "oauth_url": "https://accounts.google.com/oauth/authorize?...",
  "state": "random_state_token"
}
```

#### 4.4 Complete OAuth Connection
```http
POST /api/integrations/:integration_id/connect/oauth/callback
Authorization: Bearer <token>
Content-Type: application/json

Request:
{
  "code": "oauth_code",
  "state": "state_token",
  "site_id": "uuid" (optional)
}

Response: 200 OK
{
  "id": "uuid",
  "integration_id": "google_analytics",
  "status": "connected",
  "connected_at": "2026-01-11T10:00:00Z"
}
```

#### 4.5 Connect via API Key
```http
POST /api/integrations/:integration_id/connect/api-key
Authorization: Bearer <token>
Content-Type: application/json

Request:
{
  "site_id": "uuid" (optional),
  "api_key": "api_key_value",
  "api_secret": "api_secret_value" (optional, depending on integration)
}

Response: 200 OK
{
  "id": "uuid",
  "integration_id": "integration_id",
  "status": "connected",
  "connected_at": "2026-01-11T10:00:00Z"
}
```

#### 4.6 Test Integration Connection
```http
POST /api/integrations/:id/test
Authorization: Bearer <token>

Response: 200 OK
{
  "status": "success" | "failed",
  "message": "Connection test successful",
  "last_sync_at": "2026-01-11T10:00:00Z"
}
```

#### 4.7 Get Integration Status
```http
GET /api/integrations/:id/status
Authorization: Bearer <token>

Response: 200 OK
{
  "id": "uuid",
  "status": "connected",
  "last_sync_at": "2026-01-11T10:00:00Z",
  "next_sync_at": "2026-01-11T11:00:00Z",
  "sync_count": 150,
  "error_count": 0,
  "last_error": null
}
```

#### 4.8 Disconnect Integration
```http
DELETE /api/integrations/:id
Authorization: Bearer <token>

Response: 200 OK
{
  "message": "Integration disconnected successfully"
}
```

---

## Phase 2: Core Features APIs (Priority: HIGH)

These APIs are required for Phase 2 development (Weeks 9-16).

### 5. Dashboard & Analytics

#### 5.1 Get Dashboard Overview
```http
GET /api/dashboard/overview
Authorization: Bearer <token>
Query Params: ?site_id=uuid&date_range=7d

Response: 200 OK
{
  "kpis": {
    "total_sites": 5,
    "active_sites": 4,
    "total_posts": 120,
    "pending_insights": 8,
    "executions_pending": 3
  },
  "recent_reports": [
    {
      "id": "uuid",
      "type": "weekly",
      "site_id": "uuid",
      "site_domain": "example.com",
      "generated_at": "2026-01-10T10:00:00Z",
      "status": "completed"
    }
  ],
  "recent_insights": [
    {
      "id": "uuid",
      "title": "Content opportunity: EV charging",
      "priority": "high",
      "status": "pending",
      "created_at": "2026-01-11T09:00:00Z"
    }
  ],
  "activity_feed": [
    {
      "id": "uuid",
      "type": "post_published",
      "message": "Post 'EV Charging Guide' published to example.com",
      "timestamp": "2026-01-11T10:00:00Z"
    }
  ]
}
```

#### 5.2 Get Site Analytics
```http
GET /api/sites/:id/analytics
Authorization: Bearer <token>
Query Params: ?date_range=30d&metrics=traffic,rankings,clicks

Response: 200 OK
{
  "site_id": "uuid",
  "date_range": {
    "start": "2025-12-11",
    "end": "2026-01-11"
  },
  "metrics": {
    "organic_traffic": {
      "current": 15234,
      "previous": 14200,
      "change_percent": 7.3
    },
    "rankings": {
      "current": 45,
      "previous": 52,
      "change": 7
    },
    "clicks": {
      "current": 8234,
      "previous": 7800,
      "change_percent": 5.6
    }
  },
  "trends": [
    {
      "date": "2026-01-11",
      "traffic": 15234,
      "rankings": 45,
      "clicks": 8234
    }
  ]
}
```

### 6. Reports

#### 6.1 Get Reports
```http
GET /api/reports
Authorization: Bearer <token>
Query Params: ?site_id=uuid&type=weekly&page=1&limit=20

Response: 200 OK
{
  "data": [
    {
      "id": "uuid",
      "type": "weekly" | "monthly" | "custom",
      "site_id": "uuid",
      "site_domain": "example.com",
      "date_range": {
        "start": "2026-01-04",
        "end": "2026-01-11"
      },
      "status": "completed" | "generating" | "failed",
      "generated_at": "2026-01-11T10:00:00Z",
      "summary": {
        "traffic_change": 7.3,
        "rankings_change": 7,
        "insights_count": 12
      }
    }
  ],
  "pagination": { ... }
}
```

#### 6.2 Get Report Detail
```http
GET /api/reports/:id
Authorization: Bearer <token>

Response: 200 OK
{
  "id": "uuid",
  "type": "weekly",
  "site_id": "uuid",
  "site_domain": "example.com",
  "date_range": {
    "start": "2026-01-04",
    "end": "2026-01-11"
  },
  "status": "completed",
  "generated_at": "2026-01-11T10:00:00Z",
  "content": {
    "summary": "Weekly report content in markdown",
    "sections": [
      {
        "title": "Traffic Overview",
        "content": "...",
        "charts": [ ... ]
      }
    ],
    "insights": [
      {
        "id": "uuid",
        "title": "Content opportunity: EV charging",
        "priority": "high",
        "evidence": "..."
      }
    ]
  },
  "metrics": {
    "traffic": { ... },
    "rankings": { ... },
    "clicks": { ... }
  }
}
```

#### 6.3 Generate Report
```http
POST /api/reports/generate
Authorization: Bearer <token>
Content-Type: application/json

Request:
{
  "site_id": "uuid",
  "type": "weekly" | "monthly" | "custom",
  "date_range": {
    "start": "2026-01-04",
    "end": "2026-01-11"
  } (required for custom type)
}

Response: 202 Accepted
{
  "id": "uuid",
  "status": "generating",
  "estimated_completion": "2026-01-11T10:05:00Z"
}
```

#### 6.4 Export Report
```http
GET /api/reports/:id/export
Authorization: Bearer <token>
Query Params: ?format=pdf|markdown

Response: 200 OK
Content-Type: application/pdf or text/markdown
Content-Disposition: attachment; filename="report-2026-01-11.pdf"
```

### 7. Insights

#### 7.1 Get Insights
```http
GET /api/insights
Authorization: Bearer <token>
Query Params: ?site_id=uuid&status=pending&priority=high&page=1&limit=20

Response: 200 OK
{
  "data": [
    {
      "id": "uuid",
      "title": "Content opportunity: EV charging",
      "description": "Create content about EV charging to target high-value keywords",
      "priority": "high" | "medium" | "low",
      "status": "pending" | "approved" | "rejected" | "executed",
      "site_id": "uuid",
      "site_domain": "example.com",
      "category": "content_opportunity",
      "evidence": {
        "keywords": ["ev charging", "electric vehicle charging"],
        "search_volume": 12000,
        "competition": "low",
        "current_ranking": null
      },
      "suggested_actions": [
        {
          "type": "create_post",
          "title": "Create post about EV charging",
          "priority": "high"
        }
      ],
      "created_at": "2026-01-11T09:00:00Z",
      "updated_at": "2026-01-11T09:00:00Z"
    }
  ],
  "pagination": { ... }
}
```

#### 7.2 Get Insight Detail
```http
GET /api/insights/:id
Authorization: Bearer <token>

Response: 200 OK
{
  "id": "uuid",
  "title": "Content opportunity: EV charging",
  "description": "Detailed description...",
  "priority": "high",
  "status": "pending",
  "site_id": "uuid",
  "category": "content_opportunity",
  "evidence": {
    "keywords": ["ev charging", "electric vehicle charging"],
    "search_volume": 12000,
    "competition": "low",
    "current_ranking": null,
    "related_content": [
      {
        "url": "https://example.com/related-post",
        "title": "Related Post Title"
      }
    ]
  },
  "suggested_actions": [ ... ],
  "execution_history": [ ... ],
  "created_at": "2026-01-11T09:00:00Z"
}
```

#### 7.3 Approve Insight
```http
POST /api/insights/:id/approve
Authorization: Bearer <token>
Content-Type: application/json

Request:
{
  "action_ids": ["uuid1", "uuid2"] (optional, specific actions to approve),
  "notes": "Approved for execution" (optional)
}

Response: 200 OK
{
  "id": "uuid",
  "status": "approved",
  "execution_id": "uuid" (if auto-execute enabled),
  "updated_at": "2026-01-11T11:00:00Z"
}
```

#### 7.4 Reject Insight
```http
POST /api/insights/:id/reject
Authorization: Bearer <token>
Content-Type: application/json

Request:
{
  "reason": "Not relevant to our strategy" (optional)
}

Response: 200 OK
{
  "id": "uuid",
  "status": "rejected",
  "updated_at": "2026-01-11T11:00:00Z"
}
```

#### 7.5 Update Insight Notes
```http
PATCH /api/insights/:id/notes
Authorization: Bearer <token>
Content-Type: application/json

Request:
{
  "notes": "User notes about this insight"
}

Response: 200 OK
{
  "id": "uuid",
  "notes": "User notes about this insight",
  "updated_at": "2026-01-11T11:00:00Z"
}
```

### 8. Content Management

#### 8.1 Get Posts
```http
GET /api/sites/:id/posts
Authorization: Bearer <token>
Query Params: ?status=draft|published|scheduled&page=1&limit=20

Response: 200 OK
{
  "data": [
    {
      "id": "uuid",
      "title": "Post Title",
      "status": "draft" | "published" | "scheduled",
      "site_id": "uuid",
      "site_domain": "example.com",
      "author": "John Doe",
      "created_at": "2026-01-11T10:00:00Z",
      "published_at": "2026-01-12T10:00:00Z" (if published/scheduled),
      "wordpress_post_id": 123 (if published)
    }
  ],
  "pagination": { ... }
}
```

#### 8.2 Get Post
```http
GET /api/posts/:id
Authorization: Bearer <token>

Response: 200 OK
{
  "id": "uuid",
  "title": "Post Title",
  "content": "Post content in HTML/markdown",
  "excerpt": "Post excerpt",
  "seo": {
    "meta_title": "SEO Title",
    "meta_description": "SEO Description",
    "keywords": ["keyword1", "keyword2"]
  },
  "status": "draft",
  "site_id": "uuid",
  "author": "John Doe",
  "created_at": "2026-01-11T10:00:00Z",
  "updated_at": "2026-01-11T10:00:00Z"
}
```

#### 8.3 Create Manual Post
```http
POST /api/sites/:id/posts/manual
Authorization: Bearer <token>
Content-Type: application/json

Request:
{
  "title": "Post Title",
  "content": "Post content (HTML or markdown)",
  "excerpt": "Post excerpt" (optional),
  "seo": {
    "meta_title": "SEO Title" (optional),
    "meta_description": "SEO Description" (optional),
    "keywords": ["keyword1", "keyword2"] (optional)
  },
  "status": "draft" | "publish",
  "categories": ["Category 1"] (optional),
  "tags": ["tag1", "tag2"] (optional),
  "featured_image_url": "https://..." (optional),
  "scheduled_at": "2026-01-12T10:00:00Z" (optional, for scheduling)
}

Response: 201 Created
{
  "id": "uuid",
  "title": "Post Title",
  "status": "draft",
  "created_at": "2026-01-11T10:00:00Z"
}
```

#### 8.4 Update Post
```http
PUT /api/posts/:id
Authorization: Bearer <token>
Content-Type: application/json

Request:
{
  "title": "Updated Title",
  "content": "Updated content",
  "seo": { ... },
  "status": "draft" | "publish"
}

Response: 200 OK
{
  "id": "uuid",
  "title": "Updated Title",
  "updated_at": "2026-01-11T11:00:00Z"
}
```

#### 8.5 Delete Post
```http
DELETE /api/posts/:id
Authorization: Bearer <token>

Response: 200 OK
{
  "message": "Post deleted successfully"
}
```

#### 8.6 Publish Post to WordPress
```http
POST /api/posts/:id/publish
Authorization: Bearer <token>
Content-Type: application/json

Request:
{
  "wordpress_post_id": 123 (optional, for update),
  "categories": ["Category 1"] (optional),
  "tags": ["tag1", "tag2"] (optional)
}

Response: 200 OK
{
  "id": "uuid",
  "status": "published",
  "wordpress_post_id": 123,
  "wordpress_url": "https://example.com/post-slug",
  "published_at": "2026-01-11T11:00:00Z"
}
```

#### 8.7 Schedule Post
```http
POST /api/posts/:id/schedule
Authorization: Bearer <token>
Content-Type: application/json

Request:
{
  "scheduled_at": "2026-01-12T10:00:00Z"
}

Response: 200 OK
{
  "id": "uuid",
  "status": "scheduled",
  "scheduled_at": "2026-01-12T10:00:00Z"
}
```

#### 8.8 Generate AI Post
```http
POST /api/sites/:id/posts/ai
Authorization: Bearer <token>
Content-Type: application/json

Request:
{
  "topic": "EV charging infrastructure",
  "goal": "topical_authority" | "seo_optimization" | "engagement",
  "tone": "professional" | "casual" | "technical",
  "language": "en" | "nl" | "fr",
  "target_keywords": ["ev charging", "electric vehicle"] (optional),
  "options": {
    "include_headings": true,
    "include_faqs": true,
    "include_citations": true,
    "word_count": 1500
  }
}

Response: 202 Accepted
{
  "id": "uuid",
  "status": "generating",
  "estimated_completion": "2026-01-11T10:02:00Z",
  "credits_used": 1
}
```

#### 8.9 Get AI Post Generation Status
```http
GET /api/posts/:id/generation-status
Authorization: Bearer <token>

Response: 200 OK
{
  "id": "uuid",
  "status": "generating" | "completed" | "failed",
  "progress": 75,
  "estimated_completion": "2026-01-11T10:02:00Z",
  "error": null
}
```

#### 8.10 Get Generated AI Post
```http
GET /api/posts/:id/generated-content
Authorization: Bearer <token>

Response: 200 OK
{
  "id": "uuid",
  "title": "Generated Post Title",
  "content": "Generated post content",
  "excerpt": "Generated excerpt",
  "seo": {
    "meta_title": "...",
    "meta_description": "...",
    "keywords": [ ... ]
  },
  "status": "completed",
  "generated_at": "2026-01-11T10:02:00Z"
}
```

---

## Phase 3: Advanced Features APIs (Priority: MEDIUM)

These APIs are required for Phase 3 development (Weeks 17-24).

### 9. Bulk Campaigns

#### 9.1 Get Campaigns
```http
GET /api/campaigns
Authorization: Bearer <token>
Query Params: ?site_id=uuid&status=active&page=1&limit=20

Response: 200 OK
{
  "data": [
    {
      "id": "uuid",
      "name": "EV Campaign Q1 2026",
      "site_id": "uuid",
      "status": "active" | "completed" | "paused",
      "total_keywords": 50,
      "posts_generated": 35,
      "posts_published": 20,
      "created_at": "2026-01-11T10:00:00Z"
    }
  ],
  "pagination": { ... }
}
```

#### 9.2 Create Campaign
```http
POST /api/campaigns
Authorization: Bearer <token>
Content-Type: application/json

Request:
{
  "name": "EV Campaign Q1 2026",
  "site_id": "uuid",
  "keywords": [
    "ev charging",
    "electric vehicle charging",
    "ev infrastructure"
  ],
  "settings": {
    "goal": "topical_authority",
    "tone": "professional",
    "language": "en",
    "auto_publish": false,
    "batch_size": 10
  }
}

Response: 201 Created
{
  "id": "uuid",
  "name": "EV Campaign Q1 2026",
  "status": "active",
  "total_keywords": 3,
  "posts_generated": 0,
  "created_at": "2026-01-11T10:00:00Z"
}
```

#### 9.3 Get Campaign Detail
```http
GET /api/campaigns/:id
Authorization: Bearer <token>

Response: 200 OK
{
  "id": "uuid",
  "name": "EV Campaign Q1 2026",
  "site_id": "uuid",
  "status": "active",
  "keywords": [
    {
      "keyword": "ev charging",
      "status": "completed",
      "post_id": "uuid",
      "generated_at": "2026-01-11T10:00:00Z"
    }
  ],
  "progress": {
    "total": 50,
    "generated": 35,
    "published": 20,
    "pending": 15
  },
  "settings": { ... },
  "created_at": "2026-01-11T10:00:00Z"
}
```

#### 9.4 Get Campaign Posts
```http
GET /api/campaigns/:id/posts
Authorization: Bearer <token>
Query Params: ?status=generated|published&page=1&limit=20

Response: 200 OK
{
  "data": [
    {
      "id": "uuid",
      "title": "Post Title",
      "keyword": "ev charging",
      "status": "generated",
      "generated_at": "2026-01-11T10:00:00Z"
    }
  ],
  "pagination": { ... }
}
```

#### 9.5 Batch Approve Campaign Posts
```http
POST /api/campaigns/:id/posts/batch-approve
Authorization: Bearer <token>
Content-Type: application/json

Request:
{
  "post_ids": ["uuid1", "uuid2", "uuid3"],
  "action": "publish" | "schedule",
  "scheduled_at": "2026-01-12T10:00:00Z" (optional, for schedule)
}

Response: 200 OK
{
  "approved_count": 3,
  "posts": [
    {
      "id": "uuid1",
      "status": "published",
      "published_at": "2026-01-11T11:00:00Z"
    }
  ]
}
```

### 10. Execution Tracking

#### 10.1 Get Executions
```http
GET /api/executions
Authorization: Bearer <token>
Query Params: ?site_id=uuid&status=pending|completed|failed&page=1&limit=20

Response: 200 OK
{
  "data": [
    {
      "id": "uuid",
      "type": "create_post" | "update_post" | "publish_post",
      "status": "pending" | "in_progress" | "completed" | "failed",
      "site_id": "uuid",
      "site_domain": "example.com",
      "insight_id": "uuid" (optional),
      "post_id": "uuid" (optional),
      "created_at": "2026-01-11T10:00:00Z",
      "completed_at": "2026-01-11T10:05:00Z" (if completed),
      "error": null
    }
  ],
  "pagination": { ... }
}
```

#### 10.2 Get Execution Detail
```http
GET /api/executions/:id
Authorization: Bearer <token>

Response: 200 OK
{
  "id": "uuid",
  "type": "create_post",
  "status": "completed",
  "site_id": "uuid",
  "insight_id": "uuid",
  "post_id": "uuid",
  "result": {
    "success": true,
    "wordpress_post_id": 123,
    "wordpress_url": "https://example.com/post-slug"
  },
  "logs": [
    {
      "timestamp": "2026-01-11T10:00:00Z",
      "level": "info",
      "message": "Execution started"
    }
  ],
  "created_at": "2026-01-11T10:00:00Z",
  "completed_at": "2026-01-11T10:05:00Z"
}
```

#### 10.3 Get Execution Logs
```http
GET /api/executions/:id/logs
Authorization: Bearer <token>

Response: 200 OK
{
  "execution_id": "uuid",
  "logs": [
    {
      "timestamp": "2026-01-11T10:00:00Z",
      "level": "info" | "warning" | "error",
      "message": "Log message",
      "metadata": {}
    }
  ]
}
```

#### 10.4 Retry Execution
```http
POST /api/executions/:id/retry
Authorization: Bearer <token>

Response: 200 OK
{
  "id": "uuid",
  "status": "pending",
  "retry_count": 1,
  "created_at": "2026-01-11T11:00:00Z"
}
```

### 11. Task Board

#### 11.1 Get Tasks
```http
GET /api/tasks
Authorization: Bearer <token>
Query Params: ?insight_id=uuid&status=todo|in_progress|done&page=1&limit=20

Response: 200 OK
{
  "data": [
    {
      "id": "uuid",
      "title": "Create post about EV charging",
      "description": "Task description",
      "status": "todo" | "in_progress" | "done",
      "priority": "high" | "medium" | "low",
      "insight_id": "uuid",
      "site_id": "uuid",
      "assignee_id": "uuid" (optional),
      "notes": "User notes",
      "created_at": "2026-01-11T10:00:00Z",
      "completed_at": "2026-01-11T11:00:00Z" (if done)
    }
  ],
  "pagination": { ... }
}
```

#### 11.2 Update Task Status
```http
PATCH /api/tasks/:id/status
Authorization: Bearer <token>
Content-Type: application/json

Request:
{
  "status": "todo" | "in_progress" | "done"
}

Response: 200 OK
{
  "id": "uuid",
  "status": "done",
  "completed_at": "2026-01-11T11:00:00Z",
  "updated_at": "2026-01-11T11:00:00Z"
}
```

#### 11.3 Update Task Notes
```http
PATCH /api/tasks/:id/notes
Authorization: Bearer <token>
Content-Type: application/json

Request:
{
  "notes": "Updated task notes"
}

Response: 200 OK
{
  "id": "uuid",
  "notes": "Updated task notes",
  "updated_at": "2026-01-11T11:00:00Z"
}
```

---

## Phase 4: Additional Features APIs (Priority: LOW)

These APIs are optional enhancements for Phase 4.

### 12. Email Preview

#### 12.1 Preview Report Email
```http
POST /api/reports/:id/preview-email
Authorization: Bearer <token>
Content-Type: application/json

Request:
{
  "template": "weekly" | "monthly" | "custom",
  "recipient_email": "user@example.com" (optional, for preview)
}

Response: 200 OK
{
  "subject": "Weekly Report - example.com",
  "html": "<html>...</html>",
  "text": "Plain text version..."
}
```

#### 12.2 Send Test Email
```http
POST /api/reports/:id/send-test-email
Authorization: Bearer <token>
Content-Type: application/json

Request:
{
  "recipient_email": "test@example.com"
}

Response: 200 OK
{
  "message": "Test email sent successfully",
  "sent_at": "2026-01-11T11:00:00Z"
}
```

### 13. Multilingual Reports

#### 13.1 Get Reports by Language
```http
GET /api/reports
Authorization: Bearer <token>
Query Params: ?site_id=uuid&language=en|nl|fr

Response: 200 OK
{
  "data": [ ... ],
  "pagination": { ... }
}
```

---

## Error Responses

All endpoints should return consistent error responses:

```json
{
  "error": {
    "code": "ERROR_CODE",
    "message": "Human-readable error message",
    "details": {} (optional)
  }
}
```

### Common HTTP Status Codes

- `200 OK` - Success
- `201 Created` - Resource created
- `202 Accepted` - Request accepted, processing async
- `400 Bad Request` - Invalid request data
- `401 Unauthorized` - Authentication required
- `403 Forbidden` - Insufficient permissions
- `404 Not Found` - Resource not found
- `422 Unprocessable Entity` - Validation error
- `429 Too Many Requests` - Rate limit exceeded
- `500 Internal Server Error` - Server error

---

## Rate Limiting

All endpoints should implement rate limiting:
- **Authentication endpoints**: 5 requests per minute per IP
- **Standard endpoints**: 100 requests per minute per user
- **Heavy endpoints** (report generation, AI post generation): 10 requests per hour per user

Rate limit headers in response:
```
X-RateLimit-Limit: 100
X-RateLimit-Remaining: 95
X-RateLimit-Reset: 1641900000
```

---

## WebSocket/SSE Support (Optional)

For real-time updates, consider WebSocket or Server-Sent Events:

### WebSocket Connection
```
wss://api.westwp.com/ws?token=<jwt_token>
```

### Events
- `execution:status` - Execution status updates
- `post:generated` - AI post generation completed
- `insight:new` - New insight available
- `report:completed` - Report generation completed

---

## OpenAPI/Swagger Specification

**Required**: API service must provide OpenAPI 3.0 specification at:
```
GET /api/openapi.json
GET /api/docs (Swagger UI)
```

This allows APP service to:
- Generate TypeScript types automatically
- Validate API contracts
- Generate API client code

---

## Implementation Priority

1. **Phase 1 APIs** (Weeks 1-8) - **CRITICAL**
   - Authentication & User Management (1.1-1.14)
   - Tenant & Project Management (2.1-2.7)
   - Site Management (3.1-3.7)
   - Integration Management (4.1-4.8)

2. **Phase 2 APIs** (Weeks 9-16) - **HIGH**
   - Dashboard & Analytics (5.1-5.2)
   - Reports (6.1-6.4)
   - Insights (7.1-7.5)
   - Content Management (8.1-8.10)

3. **Phase 3 APIs** (Weeks 17-24) - **MEDIUM**
   - Bulk Campaigns (9.1-9.5)
   - Execution Tracking (10.1-10.4)
   - Task Board (11.1-11.3)

4. **Phase 4 APIs** (Weeks 25-28) - **LOW**
   - Email Preview (12.1-12.2)
   - Multilingual Reports (13.1)

---

## Notes for API Agent

1. **Authentication**: All endpoints require JWT authentication except signup/login
2. **Multi-tenancy**: All endpoints must scope data by `tenant_id` from JWT token
3. **Pagination**: Use consistent pagination format for list endpoints
4. **Error Handling**: Return consistent error format
5. **Validation**: Validate all input data
6. **OpenAPI Spec**: Provide OpenAPI 3.0 specification for type generation
7. **Rate Limiting**: Implement rate limiting as specified
8. **WebSocket/SSE**: Optional but recommended for real-time features

---

**Last Updated**: 2026-01-11  
**Status**: Ready for API Agent implementation  
**Next Step**: API Agent to review and create GitLab issues for each endpoint group

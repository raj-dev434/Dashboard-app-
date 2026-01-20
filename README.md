# WestWP APP Service

## Overview

The **WestWP APP Service** is the primary user-facing application for the WestWP AI Decision + Execution Platform. Built with Next.js 15 and React 19, it provides a comprehensive dashboard for WordPress site management, content creation, AI-powered insights, and automated execution tracking.

**Repository**: https://gitlab.com/smackcoders/westwp/app  
**Domain**: `app.westwp.com`  
**Framework**: Next.js 15 (React 19), Tailwind CSS, ShadCN UI  
**Project Manager**: @fenzik  
**Status**: ✅ **PRODUCTION READY**

---

## 🎉 Project Status

**All Phases Complete**: ✅ 21/21 tickets completed (100%)

- ✅ Phase 1: Foundation (7/7 tickets)
- ✅ Phase 2: Core Features (7/7 tickets)
- ✅ Phase 3: Advanced Features (5/5 tickets)
- ✅ Phase 4: Polish & Optimization (1/1 tickets)

**Latest Commit**: `c54f672f`  
**All Tickets**: Committed and closed

---

## Architecture

### Multi-Agent Development Context

The APP service is part of a **multi-agent development approach** where 5 separate development agents work in parallel on different repositories:

1. **API Agent** - Backend API service (NestJS) - **Only module with direct database access**
2. **App Agent** - User-facing application (Next.js) - **This service**
3. **Admin Agent** - Admin console (Next.js)
4. **Operations Agent** - Infrastructure & DevOps
5. **Status Agent** - Status page (Next.js/Static)

### Core Architecture Principles

#### 1. API-First Development

**Critical**: The APP service has **NO direct database access**. All data operations are performed exclusively through the API service at `api.westwp.com`.

```
┌─────────────┐         ┌─────────────┐         ┌─────────────┐
│   APP       │────────▶│    API     │────────▶│ PostgreSQL │
│ (Next.js)   │  REST   │  (NestJS)  │  Prisma │  Database  │
└─────────────┘         └─────────────┘         └─────────────┘
```

**Benefits:**
- Clear separation of concerns
- Single source of truth (API service)
- Easier testing and mocking
- Independent scaling of frontend and backend
- Type-safe API contracts

#### 2. Shared Database Architecture

The entire WestWP platform uses **one shared PostgreSQL database**, but only the API service connects to it directly. The APP service accesses data through REST API endpoints.

**Database Access Pattern:**
- ✅ **API Service**: Direct database access via Prisma ORM
- ❌ **APP Service**: No database connection code
- ✅ **APP Service**: All data via REST API calls

#### 3. Agent Coordination

When the APP service needs new API endpoints or database schema changes:

1. Create a GitLab issue in the API project
2. API Agent reviews and implements
3. API Agent updates OpenAPI/Swagger documentation
4. APP Agent consumes new endpoints

**See**: [Overall Scope](../../docs/common/OVERALL-SCOPE.md) for complete architecture details.

---

## Module Architecture

### Directory Structure

```
app/
├── app/                          # Next.js App Router
│   ├── [locale]/                 # Locale-aware routes (en, nl, fr)
│   │   ├── (auth)/               # Auth routes group (no layout)
│   │   │   ├── login/
│   │   │   ├── signup/
│   │   │   ├── reset-password/
│   │   │   └── verify-email/
│   │   ├── (dashboard)/          # Dashboard routes group (with layout)
│   │   │   ├── dashboard/
│   │   │   ├── sites/
│   │   │   ├── content/
│   │   │   ├── insights/
│   │   │   ├── reports/
│   │   │   ├── campaigns/
│   │   │   ├── tasks/
│   │   │   ├── executions/
│   │   │   ├── integrations/
│   │   │   └── settings/
│   │   └── onboarding/           # Onboarding flow
│   ├── globals.css               # Global styles
│   └── layout.tsx                 # Root layout
│
├── components/                    # React components
│   ├── ui/                        # ShadCN UI base components
│   │   ├── button.tsx
│   │   ├── card.tsx
│   │   ├── dialog.tsx
│   │   ├── input.tsx
│   │   └── ... (20+ components)
│   ├── auth/                      # Authentication components
│   │   ├── login-form.tsx
│   │   ├── signup-form.tsx
│   │   ├── reset-password-form.tsx
│   │   └── mfa-setup-form.tsx
│   ├── dashboard/                 # Dashboard components
│   │   ├── dashboard-layout.tsx
│   │   ├── sidebar.tsx
│   │   ├── header.tsx
│   │   ├── kpi-cards.tsx
│   │   ├── activity-feed.tsx
│   │   └── quick-actions.tsx
│   ├── sites/                     # Site management
│   │   ├── site-list.tsx
│   │   ├── site-connection-wizard.tsx
│   │   └── site-health-display.tsx
│   ├── content/                   # Content management
│   │   ├── post-form.tsx
│   │   ├── ai-post-form.tsx
│   │   ├── rich-text-editor.tsx
│   │   └── seo-fields.tsx
│   ├── insights/                  # AI insights
│   │   ├── insights-list.tsx
│   │   ├── insight-detail-view.tsx
│   │   └── insight-priority-badge.tsx
│   ├── reports/                   # Reports
│   │   ├── report-detail-view.tsx
│   │   ├── segmented-report-view.tsx
│   │   └── report-trend-chart.tsx
│   ├── campaigns/                 # Bulk campaigns
│   │   ├── campaign-creation-form.tsx
│   │   ├── campaign-list.tsx
│   │   └── batch-approval-ui.tsx
│   ├── tasks/                     # Task management
│   │   ├── task-board.tsx
│   │   ├── task-card.tsx
│   │   └── task-checklist.tsx
│   ├── executions/                # Execution tracking
│   │   ├── execution-list.tsx
│   │   ├── execution-detail-view.tsx
│   │   └── execution-logs-viewer.tsx
│   ├── integrations/              # Integration management
│   │   ├── integrations-list.tsx
│   │   └── integration-connection-modal.tsx
│   ├── onboarding/                # User onboarding
│   │   ├── onboarding-wizard.tsx
│   │   └── steps/
│   ├── settings/                  # Settings pages
│   │   └── settings-page.tsx
│   └── providers/                 # React context providers
│       └── query-client-provider.tsx
│
├── lib/                           # Utilities and helpers
│   ├── api/                       # API client module
│   │   ├── client.ts              # Axios client with interceptors
│   │   ├── config.ts              # API configuration & endpoints
│   │   ├── types.ts               # API type definitions
│   │   ├── retry.ts               # Retry logic with exponential backoff
│   │   └── README.md              # API client documentation
│   ├── hooks/                     # Custom React hooks
│   │   ├── use-auth.ts            # Authentication hooks
│   │   ├── use-sites.ts           # Site management hooks
│   │   ├── use-insights.ts        # Insights hooks
│   │   ├── use-reports.ts         # Reports hooks
│   │   ├── use-tasks.ts           # Task management hooks
│   │   ├── use-executions.ts      # Execution tracking hooks
│   │   ├── use-campaigns.ts       # Campaign hooks
│   │   ├── use-posts.ts           # Content hooks
│   │   ├── use-dashboard.ts       # Dashboard hooks
│   │   ├── use-onboarding.ts      # Onboarding hooks
│   │   ├── use-tenant.ts          # Tenant hooks
│   │   └── use-language.ts        # i18n hooks
│   ├── validations/               # Zod schemas
│   │   └── auth.ts                # Authentication validations
│   └── utils.ts                   # Utility functions
│
├── types/                         # TypeScript type definitions
│   └── index.ts                   # Shared types
│
├── i18n/                          # Internationalization
│   ├── routing.ts                 # Locale routing configuration
│   └── request.ts                 # Server-side i18n setup
│
├── messages/                      # Translation files
│   ├── en.json                    # English translations
│   ├── nl.json                    # Dutch translations
│   └── fr.json                    # French translations
│
├── __tests__/                     # Unit tests
│   ├── components/                # Component tests
│   ├── lib/                       # Utility tests
│   └── utils/                     # Test utilities
│
├── e2e/                           # End-to-end tests (Playwright)
│   └── example.spec.ts
│
├── public/                         # Static assets
│   ├── images/
│   └── icons/
│
├── .gitlab-ci.yml                 # CI/CD pipeline
├── next.config.ts                  # Next.js configuration
├── tailwind.config.ts             # Tailwind CSS configuration
├── tsconfig.json                  # TypeScript configuration
├── jest.config.js                 # Jest configuration
├── playwright.config.ts           # Playwright configuration
└── package.json                   # Dependencies
```

---

## Component Architecture

### Component Hierarchy

```
Root Layout
├── Dashboard Layout (authenticated routes)
│   ├── Sidebar (navigation)
│   ├── Header (user menu, notifications)
│   └── Main Content Area
│       ├── Dashboard Page
│       │   ├── KPI Cards
│       │   ├── Traffic Chart
│       │   ├── Activity Feed
│       │   └── Quick Actions
│       ├── Sites Page
│       │   ├── Site List
│       │   └── Site Connection Wizard
│       ├── Content Page
│       │   ├── Post Form
│       │   └── AI Post Form
│       └── ... (other pages)
└── Auth Layout (unauthenticated routes)
    ├── Login Page
    ├── Signup Page
    └── Reset Password Page
```

### Component Patterns

#### 1. Server Components (Default)

Next.js 15 uses Server Components by default. Components are server-rendered unless marked with `'use client'`.

```typescript
// app/[locale]/(dashboard)/dashboard/page.tsx
// Server Component (default)
export default async function DashboardPage() {
  const data = await fetchDashboardData(); // Server-side data fetching
  return <DashboardContent data={data} />;
}
```

#### 2. Client Components

Components that need interactivity, hooks, or browser APIs use `'use client'`.

```typescript
// components/dashboard/kpi-cards.tsx
'use client';

import { useQuery } from '@tanstack/react-query';

export function KPICards() {
  const { data } = useQuery({ queryKey: ['kpi'], queryFn: fetchKPI });
  return <div>{/* Interactive UI */}</div>;
}
```

#### 3. Compound Components

Complex UI patterns use compound components for better composition.

```typescript
// components/tasks/task-board.tsx
<TaskBoard>
  <TaskBoard.Header />
  <TaskBoard.Column status="todo">
    <TaskCard />
  </TaskBoard.Column>
  <TaskBoard.Column status="in-progress">
    <TaskCard />
  </TaskBoard.Column>
</TaskBoard>
```

---

## Routing Architecture

### Next.js App Router Structure

The application uses Next.js 15 App Router with locale-aware routing via `next-intl`.

#### Route Groups

**`(auth)`** - Authentication routes (no dashboard layout)
- `/login`
- `/signup`
- `/reset-password`
- `/verify-email`

**`(dashboard)`** - Authenticated routes (with dashboard layout)
- `/dashboard`
- `/sites`
- `/content`
- `/insights`
- `/reports`
- `/campaigns`
- `/tasks`
- `/executions`
- `/integrations`
- `/settings`

#### Locale Routing

All routes are prefixed with locale:
- `/en/dashboard`
- `/nl/dashboard`
- `/fr/dashboard`

Default locale (`en`) is accessible without prefix:
- `/dashboard` → `/en/dashboard`

#### Route Protection

Authentication is handled via middleware:

```typescript
// middleware.ts
export function middleware(request: NextRequest) {
  // Check authentication
  // Redirect to login if not authenticated
  // Handle locale routing
}
```

---

## State Management

### Server State (React Query)

All server state is managed via **TanStack React Query** (formerly React Query).

```typescript
// lib/hooks/use-sites.ts
import { useQuery, useMutation } from '@tanstack/react-query';
import { apiClient } from '@/lib/api';

export function useSites() {
  return useQuery({
    queryKey: ['sites'],
    queryFn: () => apiClient.get('/api/sites'),
  });
}

export function useCreateSite() {
  return useMutation({
    mutationFn: (data) => apiClient.post('/api/sites', data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['sites'] });
    },
  });
}
```

**Benefits:**
- Automatic caching
- Background refetching
- Optimistic updates
- Error handling
- Loading states

### Client State

Simple client state uses React `useState` or `useReducer`. Complex client state may use Zustand (if needed in future).

### Form State

Forms use **React Hook Form** with **Zod** validation:

```typescript
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';

const schema = z.object({
  email: z.string().email(),
  password: z.string().min(8),
});

export function LoginForm() {
  const form = useForm({
    resolver: zodResolver(schema),
  });
  // ...
}
```

---

## API Integration

### API Client Architecture

The API client (`lib/api/client.ts`) is a wrapper around Axios with:

#### Features

1. **Automatic Token Injection**
   - JWT tokens automatically added to requests
   - Tokens stored in localStorage

2. **Token Refresh**
   - Automatic refresh on 401 errors
   - Prevents duplicate refresh requests

3. **Request/Response Interceptors**
   - Request: Add auth headers
   - Response: Handle errors, transform data

4. **Error Handling**
   - Standardized error format
   - Network error handling
   - HTTP status code handling

5. **Retry Logic**
   - Exponential backoff
   - Configurable retry attempts

#### Usage Example

```typescript
import { apiClient } from '@/lib/api';
import { API_ENDPOINTS } from '@/lib/api/config';

// GET request
const sites = await apiClient.get(API_ENDPOINTS.SITES.LIST);

// POST request
const newSite = await apiClient.post(API_ENDPOINTS.SITES.CREATE, {
  domain: 'example.com',
  url: 'https://example.com',
});

// With error handling
try {
  const data = await apiClient.get('/api/sites');
} catch (error) {
  if (error.code === 'NETWORK_ERROR') {
    // Handle network error
  } else if (error.code === 'HTTP_401') {
    // Handle unauthorized - redirect to login
  }
}
```

### API Endpoints

All API endpoints are defined in `lib/api/config.ts`:

```typescript
export const API_ENDPOINTS = {
  AUTH: {
    LOGIN: '/api/auth/login',
    SIGNUP: '/api/auth/signup',
    REFRESH: '/api/auth/refresh-token',
    ME: '/api/auth/me',
  },
  SITES: {
    LIST: '/api/sites',
    GET: (id: string) => `/api/sites/${id}`,
    CREATE: '/api/sites',
    UPDATE: (id: string) => `/api/sites/${id}`,
  },
  // ... more endpoints
};
```

**See**: `lib/api/README.md` for complete API client documentation.

---

## Internationalization (i18n)

### Implementation

The application uses **next-intl** for internationalization with support for:

- **English (en)** - Default locale
- **Dutch (nl)**
- **French (fr)**

### Configuration

```typescript
// i18n/routing.ts
export const routing = defineRouting({
  locales: ['en', 'nl', 'fr'],
  defaultLocale: 'en',
});
```

### Usage

#### Server Components

```typescript
import { getTranslations } from 'next-intl/server';

export default async function Page() {
  const t = await getTranslations('Dashboard');
  return <h1>{t('title')}</h1>;
}
```

#### Client Components

```typescript
'use client';
import { useTranslations } from 'next-intl';

export function Component() {
  const t = useTranslations('Dashboard');
  return <h1>{t('title')}</h1>;
}
```

### Translation Files

Translations are stored in `messages/`:
- `messages/en.json`
- `messages/nl.json`
- `messages/fr.json`

### Language Switcher

The application includes a language switcher component (`components/ui/language-switcher.tsx`) that allows users to change their preferred language.

---

## Technology Stack

### Core Framework

- **Next.js 15** - React framework with App Router
- **React 19** - UI library
- **TypeScript** - Type safety

### Styling

- **Tailwind CSS** - Utility-first CSS framework
- **ShadCN UI** - Component library built on Radix UI
- **Radix UI** - Unstyled, accessible component primitives

### State Management

- **TanStack React Query** - Server state management
- **React Hook Form** - Form state management
- **Zustand** - Client state (if needed)

### Forms & Validation

- **React Hook Form** - Form library
- **Zod** - Schema validation
- **@hookform/resolvers** - Zod integration

### Rich Text Editing

- **Tiptap** - Headless rich text editor
- **@tiptap/react** - React bindings
- **@tiptap/starter-kit** - Common extensions
- **@tiptap/extension-markdown** - Markdown support

### Data Visualization

- **Recharts** - Chart library for React

### API Client

- **Axios** - HTTP client

### Internationalization

- **next-intl** - i18n for Next.js

### Testing

- **Jest** - Unit testing
- **React Testing Library** - Component testing
- **Playwright** - E2E testing

### Development Tools

- **ESLint** - Linting
- **TypeScript** - Type checking
- **Prettier** - Code formatting (via ESLint)

---

## Features

### ✅ Authentication & User Management

- **Login/Signup** - Email and password authentication
- **Password Reset** - Email-based password reset flow
- **Email Verification** - Account verification via email
- **Multi-Factor Authentication (MFA)** - TOTP-based 2FA
- **User Onboarding** - Multi-step onboarding wizard

### ✅ Dashboard

- **KPI Cards** - Real-time metrics display
- **Traffic Visualizations** - Charts and graphs
- **Recent Reports Widget** - Latest reports preview
- **Activity Feed** - Recent activity timeline
- **Quick Actions** - Common action shortcuts

### ✅ Site Management

- **Site List** - Searchable, filterable site list
- **Site Detail Pages** - Comprehensive site information
- **Health Monitoring** - Site health indicators
- **Connection Wizard** - Step-by-step site connection
- **Site Settings** - Site configuration management

### ✅ Content Management

- **Manual Post Creation** - Rich text editor (Tiptap)
- **AI Post Generation** - AI-powered content creation
- **Bulk Campaigns** - Multi-post campaign management
- **SEO Optimization** - SEO fields and optimization
- **Content Scheduling** - Schedule posts for future publication

### ✅ Insights & Reports

- **Insights Viewer** - AI-generated insights display
- **Approval Workflow** - Insight approval/rejection
- **Report Detail Viewer** - Comprehensive report display
- **Multilingual Reports** - Reports in multiple languages
- **Email Preview** - Report email preview
- **Export Functionality** - Export reports in various formats

### ✅ Task Management

- **Kanban Board** - Visual task board
- **Task Cards** - Task information display
- **Task Checklist** - Subtask management
- **Status Management** - Task status updates
- **Notes Functionality** - Task notes and comments

### ✅ Execution Tracking

- **Execution List** - List of execution runs
- **Execution Detail View** - Detailed execution information
- **Real-time Logs Viewer** - Execution logs display
- **Status Indicators** - Visual status representation
- **Retry Functionality** - Retry failed executions

### ✅ Integration Management

- **Integrations List** - Available integrations display
- **Connection Modal** - OAuth/API key connection flow
- **Status Badges** - Integration status indicators
- **OAuth Callback Handling** - OAuth flow completion

### ✅ Settings

- **Domain Configuration** - Domain settings
- **Schedule Settings** - Report schedule configuration
- **Email Preferences** - Email notification settings
- **Language Preferences** - UI language selection

---

## Getting Started

### Prerequisites

- **Node.js** 20+ (LTS recommended)
- **npm** 10+ or **yarn**
- **Git**

### Installation

```bash
# Clone the repository
git clone https://gitlab.com/smackcoders/westwp/app.git
cd app

# Install dependencies
npm install

# Copy environment variables
cp .env.example .env.local

# Run development server
npm run dev
```

The application will be available at `http://localhost:3000`.

### Environment Variables

Create a `.env.local` file:

```env
# API Configuration
NEXT_PUBLIC_API_URL=http://localhost:8000
NEXT_PUBLIC_APP_URL=http://localhost:3000

# Optional: Analytics, etc.
```

### Development Commands

```bash
# Development server
npm run dev

# Production build
npm run build

# Start production server
npm start

# Type checking
npm run type-check

# Linting
npm run lint

# Run tests
npm test

# Run tests in watch mode
npm run test:watch

# Run tests with coverage
npm run test:coverage

# Run E2E tests
npm run test:e2e

# Run E2E tests with UI
npm run test:e2e:ui
```

---

## Testing

### Unit Tests

Unit tests use **Jest** and **React Testing Library**:

```bash
npm test
```

Test files are located in `__tests__/` and co-located with components.

### E2E Tests

End-to-end tests use **Playwright**:

```bash
npm run test:e2e
```

E2E tests are located in `e2e/`.

### Test Coverage

Generate coverage reports:

```bash
npm run test:coverage
```

---

## Development Guidelines

### Code Style

- Use **TypeScript** for all files
- Follow **Next.js 15 App Router** conventions
- Use **ShadCN UI** components where possible
- Follow the design system (colors, typography, spacing)
- Use **ESLint** and **Prettier** for code formatting

### Component Guidelines

1. **Server Components by Default** - Use Server Components unless you need client-side features
2. **Client Components When Needed** - Mark with `'use client'` only when necessary
3. **Composition Over Configuration** - Prefer component composition
4. **Accessibility** - Use Radix UI components for accessibility
5. **Type Safety** - Use TypeScript types for all props and data

### API Integration Guidelines

1. **Use API Client** - Always use `apiClient` from `lib/api`
2. **Use React Query** - Use React Query hooks for server state
3. **Error Handling** - Handle errors appropriately
4. **Type Safety** - Use TypeScript types from `lib/api/types`

### Internationalization Guidelines

1. **Use Translation Keys** - Never hardcode text
2. **Namespace Organization** - Organize translations by feature
3. **Pluralization** - Use proper pluralization rules
4. **Date/Time Formatting** - Use locale-aware formatting

---

## CI/CD

The project includes a GitLab CI/CD pipeline (`.gitlab-ci.yml`) that:

1. **Linting** - Runs ESLint on every commit
2. **Type Checking** - Runs TypeScript type checking
3. **Unit Tests** - Runs Jest tests
4. **E2E Tests** - Runs Playwright tests (on merge requests)
5. **Build** - Builds the application
6. **Deployment** - Supports staging and production deployment

### Pipeline Stages

- `lint` - Code linting
- `type-check` - TypeScript type checking
- `test` - Unit tests
- `test:e2e` - E2E tests
- `build` - Production build
- `deploy:staging` - Staging deployment (manual)
- `deploy:production` - Production deployment (manual)

---

## Deployment

### Production Build

```bash
npm run build
npm start
```

### Environment Configuration

Set environment variables in your deployment platform:

- `NEXT_PUBLIC_API_URL` - API service URL
- `NEXT_PUBLIC_APP_URL` - Application URL

### Docker Deployment

The application can be containerized using the common Node.js base image from the operations module:

```dockerfile
FROM westwp/nodejs-base:latest
WORKDIR /app
COPY . .
RUN npm ci
RUN npm run build
CMD ["npm", "start"]
```

**See**: `../../docs/operations/` for complete deployment documentation.

---

## Documentation

### Module Documentation

- **API Requirements**: `../../docs/app/API-REQUIREMENTS.md`
- **Architecture Notes**: `../../docs/app/ARCHITECTURE-NOTES.md`
- **Project Scope**: `../../docs/app/PROJECT-SCOPE.md`
- **Testing Guide**: `../../docs/app/TESTING.md`

### Related Documentation

- **Overall Scope**: `../../docs/common/OVERALL-SCOPE.md`
- **Operations**: `../../docs/operations/`
- **API Module**: `../../api/README.md`

---

## Contributing

### Workflow

1. Create a feature branch from `main`
2. Make your changes
3. Write/update tests
4. Ensure all tests pass
5. Create a merge request

### Code Review

- All merge requests require code review
- Ensure CI/CD pipeline passes
- Update documentation if needed

---

## License

[Add license information]

---

**Last Updated**: 2026-01-11  
**Version**: 1.0.0 (Production Ready)  
**Status**: ✅ **COMPLETE**

# WestWP APP Service - Complete Project Scope

## Overview

The APP service is the user-facing Next.js application for the WestWP platform, providing content management, site management, insights viewing, and user onboarding capabilities.

**Repository**: https://gitlab.com/smackcoders/westwp/app  
**Domain**: `app.westwp.com`  
**Project Manager**: @fenzik

## Architecture Principles

**Critical**: The APP service follows strict API-first architecture:

- **NO Direct Database Access**: All data operations go through the API service (`api.westwp.com`)
- **API-First Development**: Consumes REST API endpoints only
- **Shared Database**: Uses the same PostgreSQL database (via API) as all other modules
- **Multi-Agent Development**: Part of 5-agent development approach
- **Agent Coordination**: Coordinates with API Agent for schema/endpoint changes via GitLab issues

See [Overall Scope](../../docs/common/OVERALL-SCOPE.md) for complete architecture details.

## Development Phases

### Phase 1: Foundation (Weeks 1-8)
**Milestone**: Phase 1: Core Foundation  
**Due Date**: 2026-03-08

**Objectives**: Establish core infrastructure, authentication, and basic UI framework.

#### Issues:
1. **#11 - App: Project Setup & Configuration**
   - Next.js 15 project initialization
   - TypeScript configuration
   - Tailwind CSS setup
   - ShadCN UI installation
   - Project structure
   - Labels: `priority::high`, `type::chore`, `module::ui`, `status::todo`

2. **#14 - API Client Setup**
   - Axios/fetch client configuration
   - Authentication middleware (JWT token management)
   - Error handling and retry logic
   - Request/response interceptors
   - Type definitions (generated from OpenAPI spec)
   - **NO database connection code**
   - Labels: `priority::high`, `type::chore`, `module::api-client`, `status::todo`

3. **#12 - App: Authentication UI**
   - Login page
   - Signup page
   - Password reset flow
   - Email verification UI
   - MFA setup UI
   - Labels: `priority::high`, `type::feature`, `module::auth`, `status::todo`

4. **#13 - App: Dashboard Layout**
   - Main layout component
   - Navigation sidebar
   - Header with user menu
   - Responsive design
   - Labels: `priority::high`, `type::feature`, `module::dashboard`, `status::todo`

5. **#2 - App: User Onboarding Flow**
   - Multi-step onboarding wizard
   - Site connection wizard
   - Integration setup UI
   - Dashboard tour
   - Labels: `priority::high`, `type::feature`, `module::onboarding`, `status::todo`

6. **#3 - App: Integration Management UI**
   - OAuth connection flow
   - API key input forms
   - Integration status display
   - Connection testing
   - Labels: `priority::high`, `type::feature`, `module::sites`, `status::todo`

7. **Internationalization (i18n)** (New)
   - next-intl configuration
   - Translation files (en, nl, fr)
   - Language switcher
   - Route localization
   - Labels: `priority::medium`, `type::chore`, `module::ui`, `status::todo`

### Phase 2: Core Features (Weeks 9-16)
**Milestone**: Phase 2: Core Features

**Objectives**: Implement essential user-facing features for content and site management.

#### Issues:
1. **#4 - App: Dashboard Home Screen**
   - KPI cards
   - Recent reports widget
   - Quick actions
   - Activity feed
   - Charts and visualizations
   - Labels: `priority::high`, `type::feature`, `module::dashboard`, `status::todo`

2. **Site Management UI** (New)
   - Site list view
   - Site detail page
   - Connection wizard
   - Health status display
   - Site settings
   - Labels: `priority::high`, `type::feature`, `module::sites`, `status::todo`

3. **Content Management - Manual Post Creation** (New)
   - Rich text editor (Tiptap)
   - Post form
   - SEO fields
   - Content preview
   - Scheduling UI
   - Labels: `priority::high`, `type::feature`, `module::content`, `status::todo`

4. **Content Management - AI Post Generation** (New)
   - AI generation form
   - Topic input
   - Goal and tone selection
   - Advanced options
   - Credit system display
   - Labels: `priority::medium`, `type::feature`, `module::content`, `status::todo`

5. **Insights Viewer** (New)
   - Insights list
   - Insight detail view
   - Action approval interface
   - Evidence links
   - Priority indicators
   - Labels: `priority::high`, `type::feature`, `module::insights`, `status::todo`

6. **#5 - App: Report Detail Viewer**
   - Report detail page
   - Trend visualizations
   - AI insights display
   - Export functionality (PDF/Markdown)
   - Labels: `priority::medium`, `type::feature`, `module::insights`, `status::todo`

7. **#7 - App: Project Settings UI**
   - Settings page
   - Domain configuration form
   - Schedule settings
   - Email preferences
   - Language preferences
   - Labels: `priority::medium`, `type::feature`, `module::dashboard`, `status::todo`

### Phase 3: Advanced Features (Weeks 17-24)
**Milestone**: Phase 3: Advanced Features

**Objectives**: Implement advanced content management, automation, and reporting features.

#### Issues:
1. **Content Management - Bulk Campaigns** (New)
   - Campaign creation form
   - Keyword input
   - Progress tracking
   - Batch approval UI
   - Labels: `priority::medium`, `type::feature`, `module::content`, `status::todo`

2. **#6 - App: AI Insights Task Board**
   - Task board component
   - Task checklist
   - Task status management
   - Notes functionality
   - Labels: `priority::medium`, `type::feature`, `module::insights`, `status::todo`

3. **Execution Tracking** (New)
   - Execution list
   - Execution detail view
   - Status indicators
   - Outcome verification
   - Logs viewer
   - Labels: `priority::medium`, `type::feature`, `module::insights`, `status::todo`

4. **#8 - App: Multilingual Content Reports**
   - Language filter
   - Content region selector
   - Segmented report view
   - Labels: `priority::low`, `type::enhancement`, `module::insights`, `status::todo`

5. **#9 - App: Email Preview and Test Send**
   - Email preview component
   - Test send functionality
   - Email template viewer
   - Labels: `priority::low`, `type::enhancement`, `module::insights`, `status::todo`

### Phase 4: Polish & Optimization (Weeks 25-28)
**Milestone**: Phase 4: Polish & Optimization

**Objectives**: Final polish, testing, performance optimization, and documentation.

#### Issues:
1. **Testing Setup** (New)
   - Jest configuration
   - React Testing Library
   - E2E test setup
   - Test utilities
   - CI integration
   - Labels: `priority::medium`, `type::chore`, `module::ui`, `status::todo`

2. Performance optimization
3. UI/UX improvements
4. Documentation completion
5. Bug fixes and refinements

## Issue Management

### Labels Structure

Labels are managed at the parent group level (`smackcoders/westwp`) and inherited by all projects:

#### Priority Labels
- `priority::critical` - Critical priority
- `priority::high` - High priority
- `priority::medium` - Medium priority
- `priority::low` - Low priority

#### Type Labels
- `type::feature` - New feature
- `type::bug` - Bug fix
- `type::enhancement` - Enhancement
- `type::documentation` - Documentation
- `type::refactor` - Refactoring
- `type::chore` - Maintenance task

#### Status Labels
- `status::todo` - Not started
- `status::in-progress` - In progress
- `status::review` - Ready for review
- `status::blocked` - Blocked
- `status::done` - Completed

#### Module Labels (APP-specific)
- `module::auth` - Authentication & authorization
- `module::dashboard` - Dashboard features
- `module::content` - Content management
- `module::sites` - Site management
- `module::insights` - Insights & reports
- `module::onboarding` - User onboarding
- `module::ui` - UI components
- `module::api-client` - API integration

### Milestones

All milestones are created at the parent group level:

1. **Phase 1: Core Foundation** (ID: 6264667)
   - Due: 2026-03-08
   - Focus: Project setup, authentication, basic UI

2. **Phase 2: Core Features** (ID: 6264683)
   - Focus: Dashboard, site management, content basics

3. **Phase 3: Advanced Features** (ID: 6264684)
   - Focus: Advanced content, insights, automation

4. **Phase 4: Polish & Optimization** (ID: 6264685)
   - Focus: Testing, optimization, documentation

## Current Status

- **Total Issues**: 20+
- **Open Issues**: 12+
- **Closed Issues**: 1 (#10 - README completed)
- **Deleted Issues**: 1 (#1 - Duplicate of #11)

## GitLab Integration

- **Parent Group**: https://gitlab.com/groups/smackcoders/westwp
- **Project**: https://gitlab.com/smackcoders/westwp/app
- **Issues**: https://gitlab.com/smackcoders/westwp/app/-/issues
- **Milestones**: Managed at group level

## API Coordination

### Requesting API Endpoints

When APP service needs new API endpoints:

1. **Create GitLab Issue** in API project: Request new endpoint
2. **API Agent Reviews**: Evaluates and implements
3. **API Documentation Updated**: OpenAPI spec updated
4. **APP Agent Consumes**: Use new endpoint in APP service

### Requesting Schema Changes

When APP service needs database schema changes:

1. **Create GitLab Issue** in API project: Request schema change
2. **API Agent Reviews**: Evaluates impact
3. **API Agent Implements**: Creates Prisma migration
4. **API Agent Updates**: Prisma schema and API endpoints
5. **APP Agent Updates**: Consume new API endpoints

### Type Generation

- Generate TypeScript types from OpenAPI/Swagger spec
- API Agent provides OpenAPI spec
- Use tools like `openapi-typescript` or similar
- Keep types in sync with API changes

## Next Steps

1. Begin Phase 1 development
2. Set up local development environment
3. Start with issue #11 (Project Setup)
4. Follow issue dependencies and milestones
5. Coordinate with API Agent for endpoint needs
6. Regular updates to @fenzik on progress

---

**Last Updated**: 2026-01-11  
**Status**: ✅ Project scope defined, issues organized, ready for development  
**Architecture**: ✅ API-first, no direct database access

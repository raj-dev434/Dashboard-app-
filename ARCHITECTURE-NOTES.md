# Architecture Notes for APP Service

## Critical Architecture Principles

### 1. NO Direct Database Access

**The APP service MUST NEVER connect directly to PostgreSQL.**

- ❌ **DO NOT** import database libraries (Prisma, SQL, etc.)
- ❌ **DO NOT** create database connection code
- ❌ **DO NOT** access database environment variables
- ✅ **DO** use API service endpoints for all data operations
- ✅ **DO** use API client for all communication

### 2. API-First Development

All data operations go through `api.westwp.com`:

```typescript
// ✅ CORRECT: Use API client
import { apiClient } from '@/lib/api/client';
const sites = await apiClient.get('/sites');

// ❌ WRONG: Direct database access
import { prisma } from '@/lib/db';  // DON'T DO THIS
const sites = await prisma.site.findMany();  // DON'T DO THIS
```

### 3. Type Generation

Generate TypeScript types from OpenAPI/Swagger spec:

```bash
# Generate types from API spec
npx openapi-typescript https://api.westwp.com/openapi.json -o types/api.ts
```

### 4. Agent Coordination

When APP service needs:
- **New API endpoints**: Create GitLab issue in API project
- **Schema changes**: Create GitLab issue in API project
- **Integration features**: Create GitLab issue in API project

## Communication Flow

```
┌─────────┐
│   APP   │
│ (Next.js)│
└────┬────┘
     │ HTTP/REST
     │
     ▼
┌─────────┐
│   API   │
│ (NestJS)│
└────┬────┘
     │
     ▼
┌─────────┐
│PostgreSQL│
└─────────┘
```

## Environment Variables

**APP Service** (`.env.local`):
```env
# API Service (required)
NEXT_PUBLIC_API_URL=https://api.westwp.com

# App URL
NEXT_PUBLIC_APP_URL=http://localhost:3000

# NO DATABASE_URL - APP service does not access database
```

**API Service** (has `DATABASE_URL`):
```env
DATABASE_URL=postgresql://user:password@host:5432/westwp_db
```

## Related Documentation

- [Overall Scope](../../docs/common/OVERALL-SCOPE.md) - Complete architecture
- [API Module](../../docs/api/) - API documentation
- [Frontend Guide](../docs/app/frontend-guide.md) - Development guide

---

**Remember**: APP service = Frontend only, API service = Backend + Database

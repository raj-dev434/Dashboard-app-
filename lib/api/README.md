# API Client Module

This module provides the API client for communicating with the WestWP API service.

## Architecture

**Critical**: This module has NO database access. All data operations go through the API service.

## Usage

### Basic Usage

```typescript
import { apiClient } from '@/lib/api';

// GET request
const sites = await apiClient.get('/api/sites');

// POST request
const newSite = await apiClient.post('/api/sites', {
  domain: 'example.com',
  url: 'https://example.com',
});

// With authentication (automatic)
apiClient.setTokens({
  access_token: 'token',
  refresh_token: 'refresh-token',
  expires_in: 3600,
});
```

### Using Endpoint Constants

```typescript
import { apiClient, API_ENDPOINTS } from '@/lib/api';

// Use endpoint constants
const sites = await apiClient.get(API_ENDPOINTS.SITES.LIST);
const site = await apiClient.get(API_ENDPOINTS.SITES.GET('site-id'));
```

### Error Handling

```typescript
import { apiClient } from '@/lib/api';

try {
  const data = await apiClient.get('/api/sites');
} catch (error) {
  if (error.code === 'NETWORK_ERROR') {
    // Handle network error
  } else if (error.code === 'HTTP_401') {
    // Handle unauthorized
  }
}
```

### Retry Logic

```typescript
import { retry } from '@/lib/api/retry';
import { apiClient } from '@/lib/api';

const fetchData = async () => {
  return await apiClient.get('/api/sites');
};

// Retry with exponential backoff
const data = await retry(fetchData, {
  maxRetries: 3,
  retryDelay: 1000,
});
```

## Features

- ✅ Automatic JWT token injection
- ✅ Automatic token refresh on 401 errors
- ✅ Request/response interceptors
- ✅ Error handling and standardization
- ✅ Retry logic with exponential backoff
- ✅ TypeScript type definitions
- ✅ NO database connection code

## Configuration

Set environment variable:
```env
NEXT_PUBLIC_API_URL=https://api.westwp.com
```

## Token Management

Tokens are stored in localStorage:
- `access_token` - JWT access token
- `refresh_token` - Refresh token
- `token_expires_at` - Token expiration timestamp

## Related Documentation

- [API Requirements](../API-REQUIREMENTS.md) - Complete API endpoint documentation
- [Architecture Notes](../ARCHITECTURE-NOTES.md) - Architecture principles

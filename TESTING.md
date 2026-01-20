# Testing Documentation

## Overview

The WestWP APP service uses a comprehensive testing strategy with:
- **Unit Tests**: Jest + React Testing Library
- **E2E Tests**: Playwright
- **Type Checking**: TypeScript compiler

## Test Setup

### Jest Configuration

Located in `jest.config.js`, configured for Next.js 15 with:
- TypeScript support via ts-jest
- Path aliases (`@/` → root directory)
- Coverage thresholds (70% minimum)
- React Testing Library setup

### Test Utilities

Located in `__tests__/utils/`:
- `test-utils.tsx`: React Testing Library wrapper with providers
- `mock-api.ts`: API response mocking utilities
- `mock-hooks.ts`: React Query hook mocking utilities

## Running Tests

### Unit Tests

```bash
# Run all tests
npm test

# Watch mode
npm run test:watch

# Coverage report
npm run test:coverage
```

### E2E Tests

```bash
# Run all E2E tests
npm run test:e2e

# Interactive UI mode
npm run test:e2e:ui

# Debug mode
npm run test:e2e:debug
```

## Writing Tests

### Component Testing

Use `renderWithProviders` from test utilities:

```tsx
import { renderWithProviders, screen } from '@/__tests__/utils/test-utils';
import { MyComponent } from '@/components/my-component';

test('renders component', () => {
  renderWithProviders(<MyComponent />);
  expect(screen.getByText('Hello')).toBeInTheDocument();
});
```

### Hook Testing

```tsx
import { renderHook } from '@testing-library/react';
import { useMyHook } from '@/lib/hooks/use-my-hook';

test('hook returns data', () => {
  const { result } = renderHook(() => useMyHook());
  expect(result.current.data).toBeDefined();
});
```

### API Mocking

```tsx
import { mockFactories } from '@/__tests__/utils/mock-api';

const mockSite = mockFactories.site({ domain: 'test.com' });
```

## CI/CD Integration

Tests run automatically in GitLab CI:
- **Unit tests**: Every merge request
- **E2E tests**: Merge requests and main branch
- **Coverage reports**: Generated and stored as artifacts

See `.gitlab-ci.yml` for configuration.

## Coverage Goals

- Branches: 70%
- Functions: 70%
- Lines: 70%
- Statements: 70%

## Best Practices

1. Test user behavior, not implementation
2. Use semantic queries (getByRole, getByLabelText)
3. Mock external dependencies
4. Keep tests isolated
5. Write descriptive test names
6. Test error states and edge cases

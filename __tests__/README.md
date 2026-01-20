# Testing Guide

This directory contains all test files for the WestWP APP service.

## Test Structure

```
__tests__/
├── app/                    # App Router tests
├── components/            # Component tests
├── lib/                   # Library/utility tests
├── utils/                 # Test utilities
│   ├── test-utils.tsx     # React Testing Library utilities
│   ├── mock-api.ts        # API mocking utilities
│   └── mock-hooks.ts      # Hook mocking utilities
└── setup.test.ts         # Test setup file
```

## Running Tests

### Unit Tests (Jest)

```bash
# Run all tests
npm test

# Run tests in watch mode
npm run test:watch

# Run tests with coverage
npm run test:coverage
```

### E2E Tests (Playwright)

```bash
# Run E2E tests
npm run test:e2e

# Run E2E tests with UI
npm run test:e2e:ui

# Debug E2E tests
npm run test:e2e:debug
```

## Test Utilities

### `renderWithProviders`

Wrapper around React Testing Library's `render` that includes:
- React Query QueryClientProvider
- next-intl NextIntlClientProvider

```tsx
import { renderWithProviders } from '@/__tests__/utils/test-utils';

test('renders component', () => {
  const { getByText } = renderWithProviders(<MyComponent />);
  expect(getByText('Hello')).toBeInTheDocument();
});
```

### Mock API Utilities

```tsx
import { createMockResponse, mockFactories } from '@/__tests__/utils/mock-api';

const mockSite = mockFactories.site({ domain: 'test.com' });
const response = createMockResponse(mockSite);
```

### Mock Hooks Utilities

```tsx
import { createMockUseQuery } from '@/__tests__/utils/mock-hooks';

jest.mock('@/lib/hooks/use-sites', () => ({
  useSites: () => createMockUseQuery({ data: [mockSite] }),
}));
```

## Writing Tests

### Component Tests

```tsx
import { renderWithProviders, screen } from '@/__tests__/utils/test-utils';
import { MyComponent } from '@/components/my-component';

describe('MyComponent', () => {
  it('renders correctly', () => {
    renderWithProviders(<MyComponent />);
    expect(screen.getByText('Hello')).toBeInTheDocument();
  });
});
```

### Hook Tests

```tsx
import { renderHook } from '@testing-library/react';
import { useMyHook } from '@/lib/hooks/use-my-hook';

describe('useMyHook', () => {
  it('returns data correctly', () => {
    const { result } = renderHook(() => useMyHook());
    expect(result.current.data).toBeDefined();
  });
});
```

## Coverage Goals

- **Branches**: 70%
- **Functions**: 70%
- **Lines**: 70%
- **Statements**: 70%

## CI Integration

Tests run automatically in GitLab CI:
- Unit tests on every merge request
- E2E tests on merge requests and main branch
- Coverage reports generated automatically

## Best Practices

1. **Test user behavior, not implementation details**
2. **Use semantic queries** (getByRole, getByLabelText)
3. **Mock external dependencies** (API calls, hooks)
4. **Keep tests isolated** (no shared state)
5. **Write descriptive test names**
6. **Test error states and edge cases**

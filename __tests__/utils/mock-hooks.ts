/**
 * Mock hooks utilities for testing
 */

import type { UseQueryResult, UseMutationResult } from '@tanstack/react-query';

export function createMockUseQuery<T>(
  data?: T,
  isLoading = false,
  error: Error | null = null
): UseQueryResult<T> {
  return {
    data,
    isLoading,
    error,
    isError: !!error,
    isSuccess: !isLoading && !error && data !== undefined,
    isFetching: false,
    refetch: jest.fn(),
    status: isLoading ? 'loading' : error ? 'error' : 'success',
  } as UseQueryResult<T>;
}

export function createMockUseMutation<TData, TVariables>(
  data?: TData,
  isPending = false,
  error: Error | null = null
): UseMutationResult<TData, Error, TVariables> {
  return {
    data,
    isPending,
    error,
    isError: !!error,
    isSuccess: !isPending && !error && data !== undefined,
    mutate: jest.fn(),
    mutateAsync: jest.fn().mockResolvedValue(data as TData),
    reset: jest.fn(),
    status: isPending ? 'pending' : error ? 'error' : 'success',
  } as UseMutationResult<TData, Error, TVariables>;
}

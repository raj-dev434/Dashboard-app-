/**
 * API Client Module
 * 
 * Central export for API client functionality.
 * NO database access - all operations go through API service.
 */

export { apiClient, default } from './client';
export type { ApiError, ApiResponse, AuthTokens } from './client';
export { API_BASE_URL, API_ENDPOINTS } from './config';
export * from './types';

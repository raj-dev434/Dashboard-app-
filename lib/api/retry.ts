/**
 * Retry utility for API requests
 * 
 * Implements exponential backoff retry logic for failed requests.
 */

export interface RetryOptions {
  maxRetries?: number;
  retryDelay?: number;
  retryableStatusCodes?: number[];
  retryableErrors?: string[];
}

const DEFAULT_OPTIONS: Required<RetryOptions> = {
  maxRetries: 3,
  retryDelay: 1000, // 1 second
  retryableStatusCodes: [408, 429, 500, 502, 503, 504],
  retryableErrors: ['NETWORK_ERROR', 'TIMEOUT'],
};

/**
 * Calculate delay with exponential backoff
 */
function calculateDelay(attempt: number, baseDelay: number): number {
  return baseDelay * Math.pow(2, attempt);
}

/**
 * Check if error is retryable
 */
function isRetryable(
  error: { code?: string; response?: { status?: number } },
  options: Required<RetryOptions>
): boolean {
  // Check status code
  if (error.response?.status) {
    return options.retryableStatusCodes.includes(error.response.status);
  }

  // Check error code
  if (error.code) {
    return options.retryableErrors.includes(error.code);
  }

  return false;
}

/**
 * Retry a function with exponential backoff
 */
export async function retry<T>(
  fn: () => Promise<T>,
  options: RetryOptions = {}
): Promise<T> {
  const opts = { ...DEFAULT_OPTIONS, ...options };
  let lastError: unknown;

  for (let attempt = 0; attempt <= opts.maxRetries; attempt++) {
    try {
      return await fn();
    } catch (error) {
      lastError = error;

      // Don't retry on last attempt
      if (attempt === opts.maxRetries) {
        break;
      }

      // Check if error is retryable
      if (!isRetryable(error as { code?: string; response?: { status?: number } }, opts)) {
        throw error;
      }

      // Calculate delay with exponential backoff
      const delay = calculateDelay(attempt, opts.retryDelay);

      // Wait before retrying
      await new Promise((resolve) => setTimeout(resolve, delay));
    }
  }

  throw lastError;
}

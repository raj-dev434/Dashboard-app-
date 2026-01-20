import { retry } from '@/lib/api/retry';

describe('Retry Utility', () => {
  beforeEach(() => {
    jest.useFakeTimers();
  });

  afterEach(() => {
    jest.useRealTimers();
  });

  it('should succeed on first attempt', async () => {
    const fn = jest.fn().mockResolvedValue('success');

    const result = await retry(fn);

    expect(result).toBe('success');
    expect(fn).toHaveBeenCalledTimes(1);
  });

  it('should retry on failure and succeed', async () => {
    const fn = jest
      .fn()
      .mockRejectedValueOnce({ code: 'NETWORK_ERROR' })
      .mockResolvedValueOnce('success');

    const promise = retry(fn, { maxRetries: 2, retryDelay: 100 });

    // Fast-forward time
    jest.advanceTimersByTime(100);

    const result = await promise;

    expect(result).toBe('success');
    expect(fn).toHaveBeenCalledTimes(2);
  });

  it('should fail after max retries', async () => {
    const error = { code: 'NETWORK_ERROR' };
    const fn = jest.fn().mockRejectedValue(error);

    const promise = retry(fn, { maxRetries: 2, retryDelay: 100 });

    // Fast-forward time
    jest.advanceTimersByTime(300);

    await expect(promise).rejects.toEqual(error);
    expect(fn).toHaveBeenCalledTimes(3); // Initial + 2 retries
  });

  it('should not retry non-retryable errors', async () => {
    const error = { code: 'VALIDATION_ERROR' };
    const fn = jest.fn().mockRejectedValue(error);

    await expect(retry(fn)).rejects.toEqual(error);
    expect(fn).toHaveBeenCalledTimes(1);
  });

  it('should use exponential backoff', async () => {
    const fn = jest
      .fn()
      .mockRejectedValueOnce({ code: 'NETWORK_ERROR' })
      .mockRejectedValueOnce({ code: 'NETWORK_ERROR' })
      .mockResolvedValueOnce('success');

    const promise = retry(fn, { maxRetries: 3, retryDelay: 100 });

    // First retry after 100ms
    jest.advanceTimersByTime(100);
    // Second retry after 200ms (exponential)
    jest.advanceTimersByTime(200);

    const result = await promise;

    expect(result).toBe('success');
    expect(fn).toHaveBeenCalledTimes(3);
  });
});

import { type ReactNode } from 'react';
import { useParcel, type Parcel } from './useParcel';
import { it, vi, expect, describe, beforeEach } from 'vitest';
import { act, waitFor, renderHook } from '@testing-library/react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';

function createWrapper() {
  const queryClient = new QueryClient({
    defaultOptions: { queries: { retry: 0 } },
  });
  return function ({ children }: { children: ReactNode }) {
    return (
      <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
    );
  };
}

describe('useParcel', function () {
  beforeEach(function () {
    vi.restoreAllMocks();
  });

  it('fetches and returns parcel data successfully', async function () {
    const mockData: Parcel = { id: 1, completed: true };
    vi.spyOn(globalThis, 'fetch').mockResolvedValueOnce({
      ok: true,
      json: async () => mockData,
    } as Response);
    const { result } = renderHook(() => useParcel('todos/1'), {
      wrapper: createWrapper(),
    });
    expect(result.current.isError).toBe(false);
    expect(result.current.isLoading).toBe(true);
    await waitFor(() => expect(result.current.isSuccess).toBe(true));
    await waitFor(() => expect(result.current.data).toEqual(mockData));
  });

  it('re-fetches data on retry', async function () {
    const mockData: Parcel = { id: 2, completed: false };
    const fetchMock = vi.spyOn(globalThis, 'fetch').mockResolvedValue({
      ok: true,
      json: async () => mockData,
    } as Response);
    const { result } = renderHook(() => useParcel('todos/2'), {
      wrapper: createWrapper(),
    });
    await waitFor(() => expect(result.current.isSuccess).toBe(true));
    act(function () {
      result.current.refetch();
    });
    expect(fetchMock).toHaveBeenCalledTimes(2);
    expect(result.current.data).toEqual(mockData);
    await waitFor(() => expect(result.current.isSuccess).toBe(true));
  });
});

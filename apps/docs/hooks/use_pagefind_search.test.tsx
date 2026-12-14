import { act, renderHook, waitFor } from '@testing-library/react';

import type { IPagefindClient, IPagefindSearchResponse } from '../lib/pagefind_client';
import { usePagefindSearch } from './use_pagefind_search';

function makeResponse(title: string): IPagefindSearchResponse {
  return {
    results: [
      {
        data: async () => ({ url: `/${title.toLowerCase()}`, excerpt: title, meta: { title } })
      }
    ]
  };
}

function failingClient(): IPagefindClient {
  return {
    debouncedSearch: vi.fn(async () => {
      throw new Error('Search backend unavailable');
    }),
    destroy: async () => {}
  };
}

describe('usePagefindSearch', () => {
  it('applies the selected package filter', async () => {
    const client: IPagefindClient = {
      debouncedSearch: vi.fn(async () => makeResponse('AppShell')),
      destroy: async () => {}
    };

    const { result } = renderHook(() =>
      usePagefindSearch({ isOpen: true, query: 'shell', packageFilter: 'components', client })
    );

    await waitFor(() => expect(result.current.status).toBe('ready'));
    expect(client.debouncedSearch).toHaveBeenCalledWith(
      'shell',
      { filters: { package: ['components'] } },
      250
    );
    expect(result.current.results[0].meta.title).toBe('AppShell');
  });

  it('keeps the newest results when an older search finishes last', async () => {
    let resolveOlderSearch: ((response: IPagefindSearchResponse) => void) | undefined;
    const client: IPagefindClient = {
      debouncedSearch: vi
        .fn<IPagefindClient['debouncedSearch']>()
        .mockImplementationOnce(
          () =>
            new Promise<IPagefindSearchResponse>(resolve => {
              resolveOlderSearch = resolve;
            })
        )
        .mockResolvedValueOnce(makeResponse('Modal')),
      destroy: async () => {}
    };
    const { result, rerender } = renderHook(
      ({ query }) => usePagefindSearch({ isOpen: true, query, packageFilter: 'all', client }),
      { initialProps: { query: 'shell' } }
    );

    rerender({ query: 'modal' });
    await waitFor(() => expect(result.current.results[0]?.meta.title).toBe('Modal'));

    await act(async () => {
      resolveOlderSearch?.(makeResponse('AppShell'));
    });

    expect(result.current.results[0].meta.title).toBe('Modal');
  });

  it('shows an error state when the search backend fails', async () => {
    const client = failingClient();
    const { result } = renderHook(() =>
      usePagefindSearch({ isOpen: true, query: 'shell', packageFilter: 'all', client })
    );

    await waitFor(() => expect(result.current.status).toBe('error'));
    expect(result.current.error).toBe('Search backend unavailable');
    expect(result.current.results).toEqual([]);
  });

  it('retries the search after an error', async () => {
    const client = failingClient();
    const { result } = renderHook(() =>
      usePagefindSearch({ isOpen: true, query: 'shell', packageFilter: 'all', client })
    );

    await waitFor(() => expect(result.current.status).toBe('error'));

    act(() => {
      result.current.retry();
    });

    await waitFor(() => expect(result.current.status).toBe('error'));
    expect(client.debouncedSearch).toHaveBeenCalledTimes(2);
  });
});

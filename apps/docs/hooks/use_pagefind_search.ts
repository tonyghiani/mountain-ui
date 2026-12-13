import { useEffect, useRef, useState } from 'react';

import { loadPagefind } from '../lib/pagefind_client';
import type {
  IPagefindClient,
  IPagefindResultData,
  IPagefindSearchOptions,
  TPackageSearchFilter
} from '../lib/pagefind_client';

const SEARCH_DEBOUNCE_MS = 250;
const MAX_RESULTS = 8;

type TSearchStatus = 'idle' | 'loading' | 'ready' | 'error';

/** Inputs controlling one reader's search session. */
export interface IUsePagefindSearchParams {
  isOpen: boolean;
  query: string;
  packageFilter: TPackageSearchFilter;
  client?: IPagefindClient;
}

/** State and recovery action exposed to the search dialog. */
export interface IPagefindSearchState {
  results: IPagefindResultData[];
  status: TSearchStatus;
  error: string | null;
  retry: () => void;
}

function getErrorMessage(error: unknown): string {
  return error instanceof Error ? error.message : 'Search could not be loaded.';
}

/** Coordinates Pagefind loading, filtered searches, and stale-response cleanup. */
export function usePagefindSearch({
  isOpen,
  query,
  packageFilter,
  client
}: IUsePagefindSearchParams): IPagefindSearchState {
  const [loadedClient, setLoadedClient] = useState<IPagefindClient | null>(null);
  const [results, setResults] = useState<IPagefindResultData[]>([]);
  const [status, setStatus] = useState<TSearchStatus>('idle');
  const [error, setError] = useState<string | null>(null);
  const [retryVersion, setRetryVersion] = useState(0);
  const requestIdRef = useRef(0);
  const activeClient = client ?? loadedClient;

  useEffect(() => {
    if (client || !isOpen || loadedClient) {
      return;
    }

    let isCurrent = true;
    setStatus('loading');
    setError(null);

    loadPagefind()
      .then(nextClient => {
        if (isCurrent) {
          setLoadedClient(nextClient);
          setStatus('idle');
        }
      })
      .catch(loadError => {
        if (isCurrent) {
          setError(getErrorMessage(loadError));
          setStatus('error');
        }
      });

    return () => {
      isCurrent = false;
    };
  }, [client, isOpen, loadedClient, retryVersion]);

  useEffect(() => {
    if (!isOpen || !activeClient) {
      return;
    }

    const requestId = ++requestIdRef.current;
    const filters: IPagefindSearchOptions['filters'] =
      packageFilter === 'all' ? {} : { package: [packageFilter] };
    setStatus('loading');
    setError(null);

    activeClient
      .debouncedSearch(query, { filters }, SEARCH_DEBOUNCE_MS)
      .then(async response => {
        if (!response) {
          return;
        }
        const resultData = await Promise.all(
          response.results.slice(0, MAX_RESULTS).map(result => result.data())
        );

        if (requestIdRef.current === requestId) {
          setResults(resultData);
          setStatus('ready');
        }
      })
      .catch(searchError => {
        if (requestIdRef.current === requestId) {
          setError(getErrorMessage(searchError));
          setStatus('error');
        }
      });

    return () => {
      requestIdRef.current += 1;
    };
  }, [activeClient, isOpen, packageFilter, query, retryVersion, retryVersion]);

  useEffect(() => {
    return () => {
      requestIdRef.current += 1;
      if (activeClient) {
        void activeClient.destroy();
      }
    };
  }, [activeClient]);

  const retry = () => {
    setError(null);
    setStatus('idle');
    setRetryVersion(version => version + 1);
  };

  return { results, status, error, retry };
}

import type { TPackageSlug } from '../content/manifest';

export type TPackageSearchFilter = 'all' | TPackageSlug;

/** One static search result rendered by the documentation dialog. */
export interface IPagefindResultData {
  url: string;
  excerpt: string;
  meta: Record<string, string>;
}

/** Pagefind filters applied before ranking results. */
export interface IPagefindSearchOptions {
  filters: Record<string, string[]>;
}

/** One ranked result whose content loads on demand. */
export interface IPagefindRankedResult {
  data: () => Promise<IPagefindResultData>;
}

/** Search response returned by Pagefind's browser module. */
export interface IPagefindSearchResponse {
  results: IPagefindRankedResult[];
}

/** Browser search client used by the documentation hook. */
export interface IPagefindClient {
  debouncedSearch: (
    term: string,
    options: IPagefindSearchOptions,
    debounceTimeoutMs: number
  ) => Promise<IPagefindSearchResponse | null>;
  destroy: () => Promise<void>;
}

interface IPagefindModule {
  createInstance: (options: {
    basePath: string;
  }) => IPagefindClient & { init: () => Promise<void> };
}

/** Loads the generated search module only when a reader opens search. */
const PAGEFIND_MODULE_URL = '/pagefind/pagefind.js';

export async function loadPagefind(): Promise<IPagefindClient> {
  const module = (await import(/* webpackIgnore: true */ PAGEFIND_MODULE_URL)) as IPagefindModule;
  const client = module.createInstance({ basePath: '/pagefind/' });
  await client.init();
  return client;
}

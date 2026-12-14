'use client';

import {
  MntAlert,
  MntButton,
  MntHeading,
  MntInput,
  MntModal,
  MntSelect
} from '@mountain-ui/react-components';
import { useBoolean, useKeyDown } from '@mountain-ui/react-hooks';
import { useState } from 'react';

import { usePagefindSearch } from '../hooks/use_pagefind_search';
import type { TPackageSearchFilter } from '../lib/pagefind_client';

const PACKAGE_FILTER_OPTIONS: { value: TPackageSearchFilter; label: string }[] = [
  { value: 'all', label: 'All packages' },
  { value: 'components', label: 'Components' },
  { value: 'hooks', label: 'Hooks' },
  { value: 'utils', label: 'Utilities' },
  { value: 'icons', label: 'Icons' }
];
const PACKAGE_FILTERS = PACKAGE_FILTER_OPTIONS.map(option => option.value);

function isPackageSearchFilter(value: string): value is TPackageSearchFilter {
  return PACKAGE_FILTERS.some(filter => filter === value);
}

/** Provides keyboard-accessible static search across all documentation packages. */
export function SearchDialog() {
  const [isOpen, { on, off }] = useBoolean();
  const [query, setQuery] = useState('');
  const [packageFilter, setPackageFilter] = useState<TPackageSearchFilter>('all');
  const { results, status, error, retry } = usePagefindSearch({ isOpen, query, packageFilter });
  const hasQuery = query.trim().length > 0;
  const hasResults = hasQuery && results.length > 0 && status !== 'error';

  useKeyDown('k', event => {
    if (event.metaKey || event.ctrlKey) {
      event.preventDefault();
      on();
    }
  });

  const handleFilterChange = (value: string) => {
    if (isPackageSearchFilter(value)) {
      setPackageFilter(value);
    }
  };

  return (
    <>
      <MntButton
        aria-expanded={isOpen}
        aria-haspopup='dialog'
        aria-keyshortcuts='Meta+K Control+K'
        data-testid='search-open'
        onClick={on}
        size='s'
        variant='outline'
      >
        Search ⌘K
      </MntButton>
      <MntModal
        aria-label='Search Mountain UI documentation'
        className='docs-search-dialog'
        data-testid='search-dialog'
        isOpen={isOpen}
        onClose={off}
      >
        <div className='docs-search-controls'>
          <MntInput
            autoFocus
            label='Search documentation'
            onChange={event => setQuery(event.target.value)}
            placeholder='Component, hook, utility, icon, or use case'
            type='search'
            value={query}
          />
          <MntSelect
            aria-label='Filter by package'
            onChange={event => handleFilterChange(event.target.value)}
            options={PACKAGE_FILTER_OPTIONS}
            value={packageFilter}
          />
        </div>

        {!hasQuery && status !== 'loading' && (
          <p className='docs-search-hint'>
            Search references, executable examples, practical use cases, and the icon catalog.
          </p>
        )}
        {status === 'loading' && <p role='status'>Searching the documentation…</p>}
        {status === 'error' && (
          <MntAlert color='danger' title='Search unavailable'>
            <p>{error}</p>
            <MntButton onClick={retry} size='s' variant='outline'>
              Try again
            </MntButton>
          </MntAlert>
        )}
        {status === 'ready' && hasQuery && results.length === 0 && (
          <p role='status'>No results for “{query}”.</p>
        )}

        {hasResults && (
          <ul className='docs-search-results' data-testid='search-results'>
            {results.map(result => {
              const url = result.url.replace(/\.html$/, '');
              return (
                <li key={result.url}>
                  <a href={url} onClick={off} className='docs-search-result-link'>
                    <span className='docs-search-result-kind'>{result.meta.kind ?? 'guide'}</span>
                    <MntHeading variant='h3'>{result.meta.title ?? result.url}</MntHeading>
                    <span dangerouslySetInnerHTML={{ __html: result.excerpt }} />
                  </a>
                </li>
              );
            })}
          </ul>
        )}
      </MntModal>
    </>
  );
}

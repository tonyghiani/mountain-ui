'use client';

import React from 'react';
import { useDarkMode, useIsClient } from '@mountain-ui/react-hooks';

/** Demonstrates persisted theme state without a server/client hydration mismatch. */
export function DarkModeExample() {
  const [isDarkMode, setDarkMode] = useDarkMode({ darkModeClassName: 'dark' });
  const isClient = useIsClient();
  const isDarkTheme = isClient && isDarkMode;

  return (
    <div data-testid='dark-mode-example'>
      <p>Dark theme is {isDarkTheme ? 'enabled' : 'disabled'}.</p>
      <button
        type='button'
        className='rounded-md bg-accent px-3 py-2 text-surface focus-visible:outline-2 focus-visible:outline-accent'
        aria-pressed={isDarkTheme}
        onClick={() => setDarkMode(!isDarkMode)}
      >
        Dark theme
      </button>
    </div>
  );
}

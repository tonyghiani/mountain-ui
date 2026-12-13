'use client';

import React from 'react';
import { MntButton, MntParagraph } from '@mountain-ui/react-components';
import { useDarkMode, useIsClient } from '@mountain-ui/react-hooks';

/** Demonstrates persisted theme state without a server/client hydration mismatch. */
export function DarkModeExample() {
  const [isDarkMode, setDarkMode] = useDarkMode({ darkModeClassName: 'dark' });
  const isClient = useIsClient();
  const isDarkTheme = isClient && isDarkMode;

  return (
    <div data-testid='dark-mode-example'>
      <MntParagraph>Dark theme is {isDarkTheme ? 'enabled' : 'disabled'}.</MntParagraph>
      <MntButton
        aria-pressed={isDarkTheme}
        onClick={() => setDarkMode(!isDarkMode)}
        variant='solid'
      >
        Dark theme
      </MntButton>
    </div>
  );
}

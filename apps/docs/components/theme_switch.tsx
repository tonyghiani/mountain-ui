'use client';

import { MntButton } from '@mountain-ui/react-components';
import { useDarkMode } from '@mountain-ui/react-hooks';

/** Switches the documentation theme through the public Mountain UI hook. */
export function ThemeSwitch() {
  const [isDarkMode, setDarkMode] = useDarkMode({ darkModeClassName: 'dark' });

  return (
    <MntButton
      aria-pressed={isDarkMode}
      data-testid='theme-switch'
      onClick={() => setDarkMode(!isDarkMode)}
      size='s'
      variant='text'
    >
      {isDarkMode ? 'Light theme' : 'Dark theme'}
    </MntButton>
  );
}

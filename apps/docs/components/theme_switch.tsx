'use client';

import { MntButton } from '@mountain-ui/react-components';
import { useDarkMode, useIsClient } from '@mountain-ui/react-hooks';

/** Switches the documentation theme through the public Mountain UI hook. */
export function ThemeSwitch() {
  const [isDarkMode, setDarkMode] = useDarkMode({ darkModeClassName: 'dark' });
  const isClient = useIsClient();
  const isDarkTheme = isClient && isDarkMode;

  return (
    <MntButton
      aria-pressed={isDarkTheme}
      data-testid='theme-switch'
      onClick={() => setDarkMode(!isDarkMode)}
      size='s'
      variant='text'
    >
      Dark theme
    </MntButton>
  );
}

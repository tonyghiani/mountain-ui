'use client';

import { usePrefersDarkMode } from '@mountain-ui/react-hooks';

export function PrefersDarkModeExample() {
  const prefersDark = usePrefersDarkMode();

  return (
    <div data-testid='prefers-dark-mode-example'>
      <p style={{ fontSize: '0.875rem', color: 'var(--c-text-muted)' }}>
        System prefers {prefersDark ? 'dark' : 'light'} mode
      </p>
    </div>
  );
}

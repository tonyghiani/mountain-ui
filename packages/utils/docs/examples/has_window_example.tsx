'use client';

import { hasWindow } from '@mountain-ui/utils';

export function HasWindowExample() {
  return (
    <div data-testid='has-window-example'>
      <p style={{ fontSize: '0.875rem', color: 'var(--c-text-muted)' }}>
        window available: {hasWindow() ? 'Yes' : 'No'}
      </p>
    </div>
  );
}

'use client';

import { useIsClient } from '@mountain-ui/react-hooks';

export function IsClientExample() {
  const isClient = useIsClient();

  return (
    <div data-testid='is-client-example'>
      <p style={{ fontSize: '0.875rem', color: 'var(--c-text-muted)' }}>
        Running on client: {isClient ? 'Yes' : 'No'}
      </p>
    </div>
  );
}

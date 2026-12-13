'use client';

import { MntGrid } from '@mountain-ui/react-components';

export function GridExample() {
  return (
    <div data-testid='grid-example'>
      <MntGrid columns={3} justifyItems='center' alignItems='center' style={{ gap: '1rem' }}>
        <div
          style={{ padding: '1rem', background: 'var(--c-surface-raised)', borderRadius: '0.5rem' }}
        >
          Item 1
        </div>
        <div
          style={{ padding: '1rem', background: 'var(--c-surface-raised)', borderRadius: '0.5rem' }}
        >
          Item 2
        </div>
        <div
          style={{ padding: '1rem', background: 'var(--c-surface-raised)', borderRadius: '0.5rem' }}
        >
          Item 3
        </div>
      </MntGrid>
    </div>
  );
}

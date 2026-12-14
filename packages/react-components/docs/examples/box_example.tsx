'use client';

import { MntBox } from '@mountain-ui/react-components';

export function BoxExample() {
  return (
    <div data-testid='box-example' style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
      <MntBox
        style={{ background: 'var(--c-surface-raised)', padding: '1rem', borderRadius: '0.5rem' }}
      >
        Box with surface-raised background
      </MntBox>
    </div>
  );
}

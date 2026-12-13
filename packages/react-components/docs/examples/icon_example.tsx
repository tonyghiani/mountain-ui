'use client';

import { MntIcon } from '@mountain-ui/icons';

export function IconExample() {
  return (
    <div data-testid='icon-example' style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
      <MntIcon icon='home' size='m' />
      <MntIcon icon='search' size='m' />
      <MntIcon icon='user' size='m' />
    </div>
  );
}

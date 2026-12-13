'use client';

import { MntIcon } from '@mountain-ui/icons';

export function IconExample() {
  return (
    <div data-testid='icon-example' style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
      <MntIcon size='m'>home</MntIcon>
      <MntIcon size='m'>search</MntIcon>
      <MntIcon size='m'>user</MntIcon>
    </div>
  );
}

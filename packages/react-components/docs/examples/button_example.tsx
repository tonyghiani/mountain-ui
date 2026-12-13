'use client';

import { MntButton } from '@mountain-ui/react-components';

export function ButtonExample() {
  return (
    <div data-testid='button-example' style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
      <MntButton variant='solid'>Solid Button</MntButton>
      <MntButton variant='outline'>Outline Button</MntButton>
      <MntButton variant='text'>Text Button</MntButton>
    </div>
  );
}

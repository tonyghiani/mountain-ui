'use client';

import { MntInput } from '@mountain-ui/react-components';

export function InputExample() {
  return (
    <div
      data-testid='input-example'
      style={{ maxWidth: '32rem', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}
    >
      <MntInput placeholder='Enter text...' />
      <MntInput placeholder='Disabled input' disabled />
    </div>
  );
}

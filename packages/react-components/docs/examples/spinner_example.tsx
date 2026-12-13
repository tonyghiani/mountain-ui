'use client';

import { MntSpinner } from '@mountain-ui/react-components';

export function SpinnerExample() {
  return (
    <div
      data-testid='spinner-example'
      style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}
    >
      <MntSpinner size='m' />
      <MntSpinner size='l' />
    </div>
  );
}

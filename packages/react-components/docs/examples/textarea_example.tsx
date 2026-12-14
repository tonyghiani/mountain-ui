'use client';

import { MntTextarea } from '@mountain-ui/react-components';

export function TextareaExample() {
  return (
    <div data-testid='textarea-example' style={{ maxWidth: '32rem' }}>
      <MntTextarea placeholder='Enter a longer message...' rows={4} />
    </div>
  );
}

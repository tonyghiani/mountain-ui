'use client';

import { MntTag } from '@mountain-ui/react-components';

export function TagExample() {
  return (
    <div data-testid='tag-example' style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
      <MntTag color='info'>Info</MntTag>
      <MntTag color='success'>Success</MntTag>
      <MntTag color='warning'>Warning</MntTag>
      <MntTag color='danger'>Danger</MntTag>
    </div>
  );
}

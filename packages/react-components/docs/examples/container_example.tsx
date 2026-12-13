'use client';

import { MntContainer } from '@mountain-ui/react-components';

export function ContainerExample() {
  return (
    <div data-testid='container-example' style={{ maxWidth: '48rem', margin: '0 auto' }}>
      <MntContainer size='article'>Container with article size constraint</MntContainer>
    </div>
  );
}

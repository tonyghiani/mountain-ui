'use client';

import { MntVisuallyHidden } from '@mountain-ui/react-components';

export function VisuallyHiddenExample() {
  return (
    <div data-testid='visually-hidden-example'>
      <label htmlFor='search'>Search</label>
      <MntVisuallyHidden as='span'>
        Search for components, hooks, utilities, and icons
      </MntVisuallyHidden>
      <input id='search' type='text' placeholder='Search...' />
    </div>
  );
}

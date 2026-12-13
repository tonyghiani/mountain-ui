'use client';

import React from 'react';
import { MntButton, MntHeading, MntModal, MntParagraph } from '@mountain-ui/react-components';
import { useBoolean } from '@mountain-ui/react-hooks';

/** Demonstrates controlled modal state shared by Storybook and the documentation. */
export function ModalExample() {
  const [isOpen, { on, off }] = useBoolean();

  return (
    <div data-testid='modal-example'>
      <MntButton onClick={on} variant='solid'>
        Open field notes
      </MntButton>
      <MntModal isOpen={isOpen} onClose={off} aria-label='Field notes'>
        <MntHeading variant='h3'>Field notes</MntHeading>
        <MntParagraph>
          The modal stays controlled by <code>useBoolean</code>. Close it with the button, the
          overlay, or the Escape key.
        </MntParagraph>
      </MntModal>
    </div>
  );
}

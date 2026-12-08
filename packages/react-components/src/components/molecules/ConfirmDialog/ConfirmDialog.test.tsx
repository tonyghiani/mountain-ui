import React from 'react';
import { cleanup, fireEvent, render, screen } from '@testing-library/react';

import { MntConfirmDialog } from './ConfirmDialog';

// MntModal calls onClose for Escape anywhere on the page, for a click on the overlay and for its
// own close button, whether it is open or not. The stub exposes that as one button.
vi.mock('../Modal', () => ({
  MntModal: ({ onClose, children }: { onClose: () => void; children: React.ReactNode }) => (
    <div>
      <button onClick={() => onClose()}>Modal close request</button>
      {children}
    </div>
  )
}));

describe('MntConfirmDialog', () => {
  afterEach(cleanup);

  it.each([
    { isOpen: true, isConfirming: false, cancels: true },
    { isOpen: true, isConfirming: true, cancels: false },
    { isOpen: false, isConfirming: false, cancels: false }
  ])(
    'cancels on a modal close request only when open and not confirming (%o)',
    ({ isOpen, isConfirming, cancels }) => {
      const onCancel = vi.fn();
      render(
        <MntConfirmDialog
          isOpen={isOpen}
          isConfirming={isConfirming}
          title='Delete the run?'
          message='This cannot be undone.'
          confirmLabel='Delete'
          onConfirm={vi.fn()}
          onCancel={onCancel}
        />
      );

      fireEvent.click(screen.getByText('Modal close request'));

      expect(onCancel).toHaveBeenCalledTimes(cancels ? 1 : 0);
    }
  );
});

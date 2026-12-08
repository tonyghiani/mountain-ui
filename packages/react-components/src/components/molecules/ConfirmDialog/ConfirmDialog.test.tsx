import React from 'react';
import { cleanup, fireEvent, render, screen } from '@testing-library/react';

import { MntConfirmDialog } from './ConfirmDialog';

// jsdom has no `showModal` or `close`. These only toggle `open`.
const stubDialog = () => {
  HTMLDialogElement.prototype.showModal = function showModal() {
    this.open = true;
  };
  HTMLDialogElement.prototype.close = function close() {
    this.open = false;
  };
};

describe('MntConfirmDialog', () => {
  beforeAll(stubDialog);
  afterEach(cleanup);

  it.each([
    { isConfirming: false, cancels: 2 },
    { isConfirming: true, cancels: 0 }
  ])('stays open on Escape pressed twice (%o)', ({ isConfirming, cancels }) => {
    const onCancel = vi.fn();
    render(
      <MntConfirmDialog
        isOpen
        isConfirming={isConfirming}
        title='Delete the run?'
        message='This cannot be undone.'
        confirmLabel='Delete'
        onConfirm={vi.fn()}
        onCancel={onCancel}
      />
    );
    const title = screen.getByText('Delete the run?');

    // A prevented keydown is what stops the browser from closing the dialog by itself.
    const wasFirstAllowed = fireEvent.keyDown(title, { key: 'Escape' });
    const wasSecondAllowed = fireEvent.keyDown(title, { key: 'Escape' });

    expect([wasFirstAllowed, wasSecondAllowed]).toEqual([false, false]);
    expect(onCancel).toHaveBeenCalledTimes(cancels);
    expect(screen.getByRole('button', { name: 'Close modal' })).toHaveProperty(
      'disabled',
      isConfirming
    );
    expect(screen.getByRole('alertdialog')).toHaveProperty('open', true);
    expect(screen.getByRole('status').textContent).toBe(isConfirming ? 'Loading' : '');
  });

  it('returns focus to cancel when the dialog stays open after confirming', () => {
    const props = {
      isOpen: true,
      title: 'Delete the run?',
      message: 'This cannot be undone.',
      confirmLabel: 'Delete',
      onConfirm: vi.fn(),
      onCancel: vi.fn()
    };
    const { rerender } = render(<MntConfirmDialog {...props} isConfirming />);

    rerender(<MntConfirmDialog {...props} isConfirming={false} />);

    expect(document.activeElement).toBe(screen.getByRole('button', { name: 'Cancel' }));
  });
});

import React from 'react';
import { cleanup, fireEvent, render, screen } from '@testing-library/react';

import { MntModal } from './Modal';

// jsdom has no `showModal` or `close`. These only toggle `open`.
const stubDialog = () => {
  HTMLDialogElement.prototype.showModal = function showModal() {
    this.open = true;
  };
  HTMLDialogElement.prototype.close = function close() {
    this.open = false;
  };
};

describe('MntModal', () => {
  beforeAll(stubDialog);
  afterEach(cleanup);

  it('opens when mounted with isOpen', () => {
    render(<MntModal isOpen aria-label='Settings' />);

    expect(screen.getByRole('dialog', { name: 'Settings' })).toHaveProperty('open', true);
  });

  it('reopens after an outside close, only while isOpen is true', () => {
    const { rerender } = render(<MntModal isOpen aria-label='Settings' />);
    const dialog = screen.getByRole<HTMLDialogElement>('dialog');

    dialog.close();
    fireEvent(dialog, new Event('close'));

    expect(dialog).toHaveProperty('open', true);

    rerender(<MntModal isOpen={false} aria-label='Settings' />);
    // The real close() fires this event; the stub does not.
    fireEvent(dialog, new Event('close'));

    expect(dialog).toHaveProperty('open', false);
  });

  it('ignores Escape while closed', () => {
    const onClose = vi.fn();
    render(<MntModal isOpen={false} onClose={onClose} aria-label='Settings' />);

    fireEvent.keyDown(document.body, { key: 'Escape' });

    expect(onClose).not.toHaveBeenCalled();
  });

  it('closes only the top modal of a stack on Escape and on a cancel event', () => {
    const onCloseOuter = vi.fn();
    const onCloseInner = vi.fn();
    render(
      <MntModal isOpen onClose={onCloseOuter} aria-label='Outer'>
        <MntModal isOpen onClose={onCloseInner} aria-label='Inner'>
          Content
        </MntModal>
      </MntModal>
    );

    fireEvent.keyDown(screen.getByText('Content'), { key: 'Escape' });
    fireEvent(
      screen.getByRole('dialog', { name: 'Inner' }),
      new Event('cancel', { cancelable: true })
    );
    // A file input inside the dialog bubbles its own `cancel`.
    fireEvent(screen.getByText('Content'), new Event('cancel', { bubbles: true }));

    expect(onCloseInner).toHaveBeenCalledTimes(2);
    expect(onCloseOuter).not.toHaveBeenCalled();
  });
});

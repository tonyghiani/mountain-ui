import React, { useImperativeHandle, useLayoutEffect, useRef } from 'react';
import mnt from 'react-mnt';
import { useEventListener } from '@mountain-ui/react-hooks';
import { MntIconButton } from '../../atoms/Button';

interface ModalProps {
  /**
   * Control the state of the modal, whether is should be open or not.
   * It is the only way to close it: a `<form method="dialog">` submit or `close()` reopens it.
   */
  isOpen?: boolean;
  /**
   * Accessible label of the close button, `Close modal` by default
   */
  closeLabel?: string;
  /**
   * Called on Escape, on the close button and on a click on the overlay.
   * The modal stays open until `isOpen` is false. Without it the close button is disabled.
   */
  onClose?: (
    _event?: React.MouseEvent<HTMLButtonElement, MouseEvent> | MouseEvent | KeyboardEvent
  ) => void;
}

const StyledDialog = mnt('dialog')<ModalProps>`
  mnt-modal
`;

/**
 * Modal component to display a popup content on page using a native html5 dialog element.
 * Name it with `aria-label` or `aria-labelledby`.
 */
export const MntModal = ({
  isOpen,
  onClose,
  closeLabel = 'Close modal',
  children,
  ref,
  onKeyDown,
  ...props
}: MntModalProps) => {
  const modalRef = useRef<HTMLDialogElement>(null);

  useImperativeHandle(ref, () => modalRef.current!, []);

  useEventListener(
    'click',
    event => event.target === modalRef.current && onClose?.(event),
    modalRef
  );

  // Close requests that arrive without a keydown inside the dialog. A native listener, because
  // react-mnt does not forward `onCancel` to the element.
  useEventListener(
    'cancel',
    event => {
      // A file input inside the dialog bubbles its own `cancel`.
      if (event.target !== modalRef.current) {
        return;
      }

      event.preventDefault();
      onClose?.();
    },
    modalRef
  );

  // A layout effect, so a modal mounted open is already open on the first paint.
  useLayoutEffect(() => {
    const dialog = modalRef.current;
    if (!isOpen || !dialog) {
      return;
    }

    // Chromium can close the dialog despite a prevented `cancel`, when Escape is pressed again
    // with focus outside it. Removed before our own close(), so only outside closes reopen it.
    const reopen = () => dialog.showModal();
    dialog.addEventListener('close', reopen);
    dialog.showModal();

    return () => {
      dialog.removeEventListener('close', reopen);
      dialog.close();
    };
  }, [isOpen]);

  // Preventing the keydown stops the browser from closing the dialog by itself. The `cancel` event
  // is not enough: Chromium ignores preventDefault on it when Escape is pressed again.
  const handleKeyDown = (event: React.KeyboardEvent<HTMLDialogElement>) => {
    onKeyDown?.(event);
    // A prevented event was already handled, by the caller or by a modal stacked inside this one.
    if (event.key !== 'Escape' || event.defaultPrevented) {
      return;
    }

    event.preventDefault();
    onClose?.(event.nativeEvent);
  };

  return (
    <StyledDialog
      ref={modalRef}
      role='dialog'
      aria-modal='true'
      onKeyDown={handleKeyDown}
      {...props}
    >
      <MntIconButton
        variant='text'
        size='l'
        icon={<CloseIcon />}
        onClick={onClose}
        disabled={!onClose}
        aria-label={closeLabel}
        className='float-end m-2'
      />
      {/* Content container to avoid matching modal on close */}
      <div className='p-4'>{children}</div>
    </StyledDialog>
  );
};

type TAccessibleName =
  | { 'aria-label': string; 'aria-labelledby'?: string }
  | { 'aria-label'?: string; 'aria-labelledby': string };

/**
 * Props of MntModal: those of the dialog element, with `aria-label` or `aria-labelledby` required.
 */
export type MntModalProps = React.ComponentPropsWithRef<typeof StyledDialog> & TAccessibleName;

MntModal.displayName = 'MntModal';

const CloseIcon = () => (
  <svg
    xmlns='http://www.w3.org/2000/svg'
    viewBox='0 0 24 24'
    width='1em'
    height='1em'
    fill='currentColor'
    preserveAspectRatio='xMidYMid meet'
    aria-hidden='true'
  >
    <path d='m13.41 12 6.3-6.29a1 1 0 1 0-1.42-1.42L12 10.59l-6.29-6.3a1 1 0 0 0-1.42 1.42l6.3 6.29-6.3 6.29a1 1 0 0 0 0 1.42 1 1 0 0 0 1.42 0l6.29-6.3 6.29 6.3a1 1 0 0 0 1.42 0 1 1 0 0 0 0-1.42Z' />
  </svg>
);

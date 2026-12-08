import React, { useEffect, useId, useRef } from 'react';

import { MntButton } from '../../atoms/Button';
import { MntSpinner } from '../../atoms/Spinner';
import { MntModal, MntModalProps } from '../Modal';

export type MntConfirmDialogColor = 'primary' | 'danger';

export interface MntConfirmDialogProps extends Omit<
  MntModalProps,
  'color' | 'isOpen' | 'onCancel' | 'onClose' | 'title'
> {
  /**
   * Whether the dialog is open
   */
  isOpen: boolean;
  /**
   * Dialog title, also its accessible name
   */
  title: React.ReactNode;
  /**
   * What confirming will do
   */
  message: React.ReactNode;
  /**
   * Label of the confirm button
   */
  confirmLabel: React.ReactNode;
  /**
   * Label of the cancel button
   */
  cancelLabel?: React.ReactNode;
  /**
   * Color of the confirm button, `danger` for destructive actions
   */
  color?: MntConfirmDialogColor;
  /**
   * Shows the confirm button as loading and disables both buttons, Escape and the overlay
   */
  isConfirming?: boolean;
  onConfirm: () => void;
  onCancel: () => void;
}

/**
 * ConfirmDialog component to ask for confirmation before an action, built on MntModal.
 * Focus starts on the cancel button; Escape and a click on the overlay cancel.
 */
export const MntConfirmDialog = ({
  isOpen,
  title,
  message,
  confirmLabel,
  cancelLabel = 'Cancel',
  color = 'primary',
  isConfirming = false,
  onConfirm,
  onCancel,
  ...props
}: MntConfirmDialogProps) => {
  const titleId = useId();
  const messageId = `${titleId}-message`;
  const cancelButtonRef = useRef<HTMLButtonElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);

  // MntModal opens the native dialog during render, which focuses its close button first.
  useEffect(() => {
    if (isOpen) cancelButtonRef.current?.focus();
  }, [isOpen]);

  // Confirming disables the focused button, which would drop focus out of the dialog.
  useEffect(() => {
    if (isConfirming) titleRef.current?.focus();
  }, [isConfirming]);

  // MntModal listens to Escape on the whole page, even while closed.
  const handleClose = () => {
    if (isOpen && !isConfirming) onCancel();
  };

  return (
    <MntModal
      isOpen={isOpen}
      onClose={handleClose}
      // Escape closes a native modal dialog on its own; MntModal's Escape handler decides instead.
      onCancel={event => event.preventDefault()}
      role='alertdialog'
      aria-labelledby={titleId}
      aria-describedby={messageId}
      {...props}
    >
      <h2 ref={titleRef} id={titleId} tabIndex={-1} className='mnt-confirm-dialog-title'>
        {title}
      </h2>
      <div id={messageId} className='mnt-confirm-dialog-message'>
        {message}
      </div>
      <div className='mnt-confirm-dialog-actions'>
        <MntButton
          ref={cancelButtonRef}
          variant='text'
          color={color}
          disabled={isConfirming}
          onClick={onCancel}
        >
          {cancelLabel}
        </MntButton>
        <MntButton
          variant='solid'
          color={color}
          disabled={isConfirming}
          aria-busy={isConfirming || undefined}
          leftIcon={isConfirming ? <MntSpinner size='s' aria-hidden='true' /> : undefined}
          onClick={onConfirm}
        >
          {confirmLabel}
        </MntButton>
      </div>
    </MntModal>
  );
};

MntConfirmDialog.displayName = 'MntConfirmDialog';

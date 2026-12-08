import React, { useEffect, useId, useRef } from 'react';

import { MntButton } from '../../atoms/Button';
import { MntVisuallyHidden } from '../../atoms/VisuallyHidden';
import { MntModal, MntModalProps } from '../Modal';

export type MntConfirmDialogColor = 'primary' | 'danger';

export interface MntConfirmDialogProps extends Omit<
  MntModalProps,
  'color' | 'isOpen' | 'onCancel' | 'onClose' | 'onKeyDown' | 'ref' | 'title'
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
   * Shows the confirm button as loading and disables both buttons, the close button, Escape and the overlay
   */
  isConfirming?: boolean;
  /**
   * Announced to screen readers while confirming
   */
  loadingLabel?: string;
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
  loadingLabel = 'Loading',
  onConfirm,
  onCancel,
  ...props
}: MntConfirmDialogProps) => {
  const titleId = useId();
  const messageId = `${titleId}-message`;
  const cancelButtonRef = useRef<HTMLButtonElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);

  // Opening the native dialog focuses its first control, the close button.
  useEffect(() => {
    if (isOpen) cancelButtonRef.current?.focus();
  }, [isOpen]);

  // Confirming disables the focused button, which would drop focus out of the dialog.
  // A dialog that stays open afterwards, say on a failed action, gets focus back on a button.
  useEffect(() => {
    if (isConfirming) {
      titleRef.current?.focus();
    } else if (document.activeElement === titleRef.current) {
      cancelButtonRef.current?.focus();
    }
  }, [isConfirming]);

  return (
    <MntModal
      isOpen={isOpen}
      onClose={isConfirming ? undefined : onCancel}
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
        <MntButton variant='solid' color={color} isLoading={isConfirming} onClick={onConfirm}>
          {confirmLabel}
        </MntButton>
      </div>
      {/* Mounted while idle too: a live region added already filled is often not announced. */}
      <MntVisuallyHidden role='status'>{isConfirming && loadingLabel}</MntVisuallyHidden>
    </MntModal>
  );
};

MntConfirmDialog.displayName = 'MntConfirmDialog';

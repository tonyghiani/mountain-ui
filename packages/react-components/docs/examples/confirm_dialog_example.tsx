'use client';

import { MntButton } from '@mountain-ui/react-components';
import { MntConfirmDialog } from '@mountain-ui/react-components';
import { useBoolean } from '@mountain-ui/react-hooks';

export function ConfirmDialogExample() {
  const [isOpen, { on, off }] = useBoolean(false);

  return (
    <div
      data-testid='confirm-dialog-example'
      style={{ display: 'flex', gap: '0.75rem', alignItems: 'center' }}
    >
      <MntButton onClick={on} variant='solid'>
        Delete file
      </MntButton>
      <MntConfirmDialog
        isOpen={isOpen}
        onCancel={off}
        onConfirm={() => {}}
        title='Delete file?'
        color='danger'
        message='Are you sure you want to delete this file? This action cannot be undone.'
        confirmLabel='Delete'
        cancelLabel='Cancel'
      />
    </div>
  );
}

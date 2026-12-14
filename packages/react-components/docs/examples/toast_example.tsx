'use client';

import { MntButton } from '@mountain-ui/react-components';
import { MntToastProvider, useMntToast } from '@mountain-ui/react-components';

function ToastButtons() {
  const { show: showToast } = useMntToast();

  return (
    <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
      <MntButton
        onClick={() => showToast({ title: 'Success', message: 'Changes saved', color: 'info' })}
        variant='solid'
      >
        Show success
      </MntButton>
      <MntButton
        onClick={() => showToast({ title: 'Warning', message: 'Please review', color: 'warning' })}
        variant='outline'
      >
        Show warning
      </MntButton>
      <MntButton
        onClick={() =>
          showToast({ title: 'Error', message: 'Something went wrong', color: 'danger' })
        }
        variant='outline'
      >
        Show error
      </MntButton>
    </div>
  );
}

export function ToastExample() {
  return (
    <MntToastProvider>
      <div data-testid='toast-example'>
        <ToastButtons />
      </div>
    </MntToastProvider>
  );
}

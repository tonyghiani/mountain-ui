'use client';

import { MntButton } from '@mountain-ui/react-components';
import { MntToastProvider, useMntToast } from '@mountain-ui/react-components';

export function ToastExample() {
  const { showToast } = useMntToast();

  return (
    <MntToastProvider>
      <div data-testid='toast-example' style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
        <MntButton
          onClick={() => showToast({ title: 'Success', message: 'Changes saved', color: 'ok' })}
          variant='solid'
        >
          Show success
        </MntButton>
        <MntButton
          onClick={() => showToast({ title: 'Warning', message: 'Please review', color: 'warn' })}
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
    </MntToastProvider>
  );
}

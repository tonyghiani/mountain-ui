'use client';

import { MntAlert } from '@mountain-ui/react-components';

export function AlertExample() {
  return (
    <div data-testid='alert-example'>
      <MntAlert color='info' title='Information'>
        This is an informational alert message.
      </MntAlert>
      <MntAlert color='success' title='Success'>
        Your changes have been saved successfully.
      </MntAlert>
      <MntAlert color='warning' title='Warning'>
        Please review the following items before proceeding.
      </MntAlert>
      <MntAlert color='danger' title='Error'>
        An error occurred while processing your request.
      </MntAlert>
    </div>
  );
}

'use client';

import { MntField } from '@mountain-ui/react-components';
import { MntInput } from '@mountain-ui/react-components';

export function FieldExample() {
  return (
    <div
      data-testid='field-example'
      style={{ maxWidth: '32rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}
    >
      <MntField label='Email address'>
        <MntInput type='email' placeholder='name@example.com' />
      </MntField>
      <MntField label='Password' error='Invalid password'>
        <MntInput type='password' placeholder='••••••••' />
      </MntField>
    </div>
  );
}

'use client';

import { MntCheckbox } from '@mountain-ui/react-components';
import { useBoolean } from '@mountain-ui/react-hooks';

export function CheckboxExample() {
  const [isChecked, { on, off }] = useBoolean();

  return (
    <div
      data-testid='checkbox-example'
      style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}
    >
      <MntCheckbox checked={isChecked} onChange={isChecked ? off : on}>
        Accept terms and conditions
      </MntCheckbox>
      <MntCheckbox disabled>Disabled checkbox</MntCheckbox>
    </div>
  );
}

'use client';

import { MntSelect } from '@mountain-ui/react-components';

export function SelectExample() {
  return (
    <div data-testid='select-example' style={{ maxWidth: '24rem' }}>
      <MntSelect
        placeholder='Choose an option'
        options={[
          { value: 'option1', label: 'Option 1' },
          { value: 'option2', label: 'Option 2' },
          { value: 'option3', label: 'Option 3' }
        ]}
      />
    </div>
  );
}

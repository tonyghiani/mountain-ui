import React from 'react';
import { render, screen } from '@testing-library/react';

import { MntCheckbox } from './Checkbox';

describe('MntCheckbox', () => {
  it('follows the indeterminate prop on the native checkbox', () => {
    const { rerender } = render(<MntCheckbox label='Select all' indeterminate />);
    const checkbox = screen.getByRole<HTMLInputElement>('checkbox', { name: 'Select all' });

    expect(checkbox.indeterminate).toBe(true);

    rerender(<MntCheckbox label='Select all' indeterminate={false} />);

    expect(checkbox.indeterminate).toBe(false);
  });
});

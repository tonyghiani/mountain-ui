import React from 'react';
import { render, screen } from '@testing-library/react';

import { MntField } from './Field';

describe('MntField', () => {
  it('keeps the id a control already has and points the label at it', () => {
    render(
      <MntField label='Name'>
        <input id='own-id' />
      </MntField>
    );

    expect(screen.getByRole('textbox', { name: 'Name' }).id).toBe('own-id');
  });

  it('describes the control by its own description, the hint and the error, and marks it invalid and required', () => {
    render(
      <MntField label='Name' hint='Your full name' error='Too long' required>
        <input aria-describedby='external' />
      </MntField>
    );

    const control = screen.getByRole<HTMLInputElement>('textbox', { name: 'Name' });
    const [externalId, hintId, errorId] =
      control.getAttribute('aria-describedby')?.split(' ') ?? [];

    expect(externalId).toBe('external');
    expect(document.getElementById(hintId)?.textContent).toBe('Your full name');
    expect(document.getElementById(errorId)?.textContent).toBe('Too long');
    expect(control.getAttribute('aria-invalid')).toBe('true');
    expect(control.required).toBe(true);
  });
});

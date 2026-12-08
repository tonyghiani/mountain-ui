import React from 'react';
import { render, screen } from '@testing-library/react';

import { MntField } from '../Field';

import { MntInput } from './Input';

const getDescriptions = (control: HTMLElement) =>
  control
    .getAttribute('aria-describedby')
    ?.split(' ')
    .map(id => document.getElementById(id)?.textContent);

describe('MntInput', () => {
  it('labels the input and not a button passed as an adornment', () => {
    render(
      <MntInput label='Search'>
        <button type='button'>Clear</button>
      </MntInput>
    );

    expect(screen.getByLabelText('Search', { exact: true }).tagName).toBe('INPUT');
    expect(screen.getByRole('button', { name: 'Clear' }).closest('label')).toBeNull();
  });

  it('marks an error status invalid unless the caller says otherwise, described by the caption', () => {
    const { rerender } = render(<MntInput label='Name' status='error' caption='Too long' />);

    const input = screen.getByRole('textbox', { name: 'Name' });

    expect(input.getAttribute('aria-invalid')).toBe('true');
    expect(getDescriptions(input)).toEqual(['Too long']);

    rerender(<MntInput label='Name' status='error' caption='Too long' aria-invalid={false} />);

    expect(input.getAttribute('aria-invalid')).toBe('false');
  });

  it('adds a late caption to a live region that is already mounted, so it is announced', () => {
    const { container, rerender } = render(<MntInput label='Name' />);
    const liveRegion = container.querySelector('[aria-live="polite"]');

    rerender(<MntInput label='Name' status='error' caption='Too long' />);

    expect(liveRegion?.textContent).toBe('Too long');
  });

  it('keeps the id, description and invalid state a field sets and appends the caption', () => {
    render(
      <MntField label='Name' error='Too long'>
        <MntInput caption='As on your passport' />
      </MntField>
    );

    const input = screen.getByRole('textbox', { name: 'Name' });

    expect(input.getAttribute('aria-describedby')?.split(' ')[0]).toBe(`${input.id}-error`);
    expect(getDescriptions(input)).toEqual(['Too long', 'As on your passport']);
    expect(input.getAttribute('aria-invalid')).toBe('true');
  });
});

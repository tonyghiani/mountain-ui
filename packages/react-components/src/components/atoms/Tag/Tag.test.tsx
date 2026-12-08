import React from 'react';
import { cleanup, fireEvent, render, screen } from '@testing-library/react';

import { MntTag } from './Tag';

describe('MntTag', () => {
  afterEach(cleanup);

  it('is a button named after its content and status when clickable', () => {
    const onClick = vi.fn();
    render(
      <MntTag status='danger' statusLabel='Failing' onClick={onClick}>
        api
      </MntTag>
    );

    const button = screen.getByRole('button', { name: /api.*Failing/ });
    fireEvent.click(button);

    expect(button.getAttribute('type')).toBe('button');
    expect(onClick).toHaveBeenCalledTimes(1);
  });
});

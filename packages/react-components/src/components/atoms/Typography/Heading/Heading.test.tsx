import React from 'react';
import { cleanup, render, screen } from '@testing-library/react';

import { MntHeading } from './Heading';

describe('MntHeading', () => {
  afterEach(cleanup);

  it('is a level 1 heading without a variant', () => {
    render(<MntHeading>Mountain UI</MntHeading>);

    expect(screen.getByRole('heading', { level: 1, name: 'Mountain UI' })).toBeTruthy();
  });
});

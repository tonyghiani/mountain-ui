import React from 'react';
import { fireEvent, render, screen } from '@testing-library/react';

import { MntAppShell } from './AppShell';

describe('MntAppShell', () => {
  it('moves focus past the navigation to the main content from the skip link', () => {
    render(
      <MntAppShell navigation={<MntAppShell.NavItem href='#runs'>Runs</MntAppShell.NavItem>}>
        Content
      </MntAppShell>
    );

    fireEvent.click(screen.getByRole('link', { name: 'Skip to content' }));

    expect(document.activeElement).toBe(screen.getByRole('main'));
  });
});

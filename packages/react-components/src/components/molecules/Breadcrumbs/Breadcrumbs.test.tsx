import React from 'react';
import { render, screen } from '@testing-library/react';

import { MntBreadcrumbs } from './Breadcrumbs';

describe('MntBreadcrumbs', () => {
  it('names the navigation and lists only rendered crumbs, with separators hidden from screen readers', () => {
    render(
      <MntBreadcrumbs>
        {false}
        <a href='/'>Home</a>
        {null}
        <a href='/blog'>Blog</a>
      </MntBreadcrumbs>
    );

    const crumbs = screen.getByRole('navigation', { name: 'Breadcrumb' });
    const items = screen.getAllByRole('listitem');

    expect(items.map(item => item.textContent)).toEqual(['Home', '/Blog']);
    expect(crumbs.querySelector('[aria-hidden="true"]')?.textContent).toBe('/');
  });
});

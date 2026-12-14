'use client';

import { MntBreadcrumbs } from '@mountain-ui/react-components';

export function BreadcrumbsExample() {
  return (
    <div data-testid='breadcrumbs-example'>
      <MntBreadcrumbs>
        <li>Home</li>
        <li>Documentation</li>
        <li>Components</li>
        <li>Button</li>
      </MntBreadcrumbs>
    </div>
  );
}

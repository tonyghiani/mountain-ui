'use client';

import { MntBreadcrumbs } from '@mountain-ui/react-components';

export function BreadcrumbsExample() {
  return (
    <div data-testid='breadcrumbs-example'>
      <MntBreadcrumbs items={['Home', 'Documentation', 'Components']} />
    </div>
  );
}

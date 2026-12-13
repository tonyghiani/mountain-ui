'use client';

import { MntEmptyState } from '@mountain-ui/react-components';
import { MntButton } from '@mountain-ui/react-components';

export function EmptyStateExample() {
  return (
    <div data-testid='empty-state-example' style={{ maxWidth: '32rem' }}>
      <MntEmptyState
        title='No results found'
        description='Try adjusting your search terms or filters to find what you are looking for.'
      >
        <MntButton variant='solid'>Clear filters</MntButton>
      </MntEmptyState>
    </div>
  );
}

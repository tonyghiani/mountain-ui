'use client';

import { deepMerge } from '@mountain-ui/utils';

export function DeepMergeExample() {
  const base = { a: 1, b: { c: 2, d: 3 } };
  const patch = { b: { d: 4, e: 5 } };

  return (
    <div data-testid='deep-merge-example'>
      <p style={{ fontSize: '0.875rem', color: 'var(--c-text-muted)' }}>
        deepMerge result: {JSON.stringify(deepMerge(base, patch))}
      </p>
    </div>
  );
}

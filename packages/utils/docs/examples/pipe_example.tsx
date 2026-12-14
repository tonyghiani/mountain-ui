'use client';
import React from 'react';

import { pipe } from '@mountain-ui/utils';

export function PipeExample() {
  const add1 = (x: number) => x + 1;
  const multiply2 = (x: number) => x * 2;
  const toString = (x: number) => x.toString();

  const result = pipe(5, add1, multiply2, toString);

  return (
    <div data-testid='pipe-example'>
      <p style={{ fontSize: '0.875rem', color: 'var(--c-text-muted)' }}>
        pipe(5, add1, multiply2, toString) = '{result}'
      </p>
    </div>
  );
}

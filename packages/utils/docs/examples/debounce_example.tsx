'use client';
import React from 'react';

import { useCallback, useEffect, useState } from 'react';

export function DebounceExample() {
  const [count, setCount] = useState(0);
  const [debouncedCount, setDebouncedCount] = useState(0);

  const debouncedSetCount = useCallback((value: number) => setDebouncedCount(value), 300);

  useEffect(() => {
    debouncedSetCount(count);
  }, [count, debouncedSetCount]);

  return (
    <div
      data-testid='debounce-example'
      style={{ display: 'flex', gap: '0.75rem', flexDirection: 'column' }}
    >
      <button
        onClick={() => setCount(c => c + 1)}
        style={{
          padding: '0.5rem 1rem',
          background: 'var(--c-accent)',
          border: 'none',
          borderRadius: '0.5rem',
          color: 'var(--c-surface)',
          cursor: 'pointer'
        }}
      >
        Click me
      </button>
      <p style={{ fontSize: '0.875rem', color: 'var(--c-text-muted)' }}>Immediate: {count}</p>
      <p style={{ fontSize: '0.875rem', color: 'var(--c-text-muted)' }}>
        Debounced: {debouncedCount}
      </p>
    </div>
  );
}

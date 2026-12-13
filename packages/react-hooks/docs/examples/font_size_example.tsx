'use client';

import { useFontSize } from '@mountain-ui/react-hooks';

export function FontSizeExample() {
  const [fontSize, { increase, decrease, reset }] = useFontSize();

  return (
    <div
      data-testid='font-size-example'
      style={{ display: 'flex', gap: '0.75rem', alignItems: 'center', flexWrap: 'wrap' }}
    >
      <p style={{ fontSize: fontSize + 'px', color: 'var(--c-text-muted)' }}>
        Sample text at {fontSize}px
      </p>
      <button
        onClick={increase}
        style={{
          padding: '0.5rem 1rem',
          background: 'var(--c-accent)',
          border: 'none',
          borderRadius: '0.5rem',
          color: 'var(--c-surface)',
          cursor: 'pointer'
        }}
      >
        Increase
      </button>
      <button
        onClick={decrease}
        style={{
          padding: '0.5rem 1rem',
          background: 'var(--c-border)',
          border: 'none',
          borderRadius: '0.5rem',
          color: 'var(--c-surface)',
          cursor: 'pointer'
        }}
      >
        Decrease
      </button>
      <button
        onClick={reset}
        style={{
          padding: '0.5rem 1rem',
          background: 'var(--c-border)',
          border: 'none',
          borderRadius: '0.5rem',
          color: 'var(--c-surface)',
          cursor: 'pointer'
        }}
      >
        Reset
      </button>
    </div>
  );
}

'use client';

import { useClipboard } from '@mountain-ui/react-hooks';

export function ClipboardExample() {
  const { copy, isCopied } = useClipboard();

  return (
    <div
      data-testid='clipboard-example'
      style={{ display: 'flex', gap: '0.75rem', alignItems: 'center' }}
    >
      <button
        onClick={() => copy('Hello from Mountain UI')}
        style={{
          padding: '0.5rem 1rem',
          background: 'var(--c-accent)',
          border: 'none',
          borderRadius: '0.5rem',
          color: 'var(--c-surface)',
          cursor: 'pointer'
        }}
      >
        Copy text
      </button>
      {isCopied && (
        <span style={{ fontSize: '0.875rem', color: 'var(--c-text-muted)' }}>Copied!</span>
      )}
    </div>
  );
}

'use client';

import { useBoolean } from '@mountain-ui/react-hooks';

export function BooleanExample() {
  const [isOn, { toggle }] = useBoolean(false);

  return (
    <div
      data-testid='boolean-example'
      style={{ display: 'flex', gap: '0.75rem', alignItems: 'center' }}
    >
      <span>Toggle is {isOn ? 'on' : 'off'}</span>
      <button
        onClick={toggle}
        style={{
          padding: '0.5rem 1rem',
          background: isOn ? 'var(--c-accent)' : 'var(--c-border)',
          border: 'none',
          borderRadius: '0.5rem',
          color: 'var(--c-surface)',
          cursor: 'pointer'
        }}
      >
        {isOn ? 'Turn off' : 'Turn on'}
      </button>
    </div>
  );
}

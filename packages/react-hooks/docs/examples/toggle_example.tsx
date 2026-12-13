'use client';

import { useToggle } from '@mountain-ui/react-hooks';

export function ToggleExample() {
  const [isOn, toggle] = useToggle(false);

  return (
    <div
      data-testid='toggle-example'
      style={{ display: 'flex', gap: '0.75rem', alignItems: 'center' }}
    >
      <span>Status: {isOn ? 'on' : 'off'}</span>
      <button
        onClick={toggle}
        style={{
          padding: '0.5rem 1rem',
          background: 'var(--c-accent)',
          border: 'none',
          borderRadius: '0.5rem',
          color: 'var(--c-surface)',
          cursor: 'pointer'
        }}
      >
        Toggle
      </button>
    </div>
  );
}

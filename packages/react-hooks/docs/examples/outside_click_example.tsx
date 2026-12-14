'use client';

import { useOutsideClick } from '@mountain-ui/react-hooks';
import { useRef, useState } from 'react';

export function OutsideClickExample() {
  const ref = useRef<HTMLDivElement>(null);
  const [isOpen, setIsOpen] = useState(false);

  useOutsideClick(ref as any, () => setIsOpen(false));

  return (
    <div data-testid='outside-click-example'>
      <button
        onClick={() => setIsOpen(!isOpen)}
        style={{
          padding: '0.5rem 1rem',
          background: 'var(--c-accent)',
          border: 'none',
          borderRadius: '0.5rem',
          color: 'var(--c-surface)',
          cursor: 'pointer'
        }}
      >
        Toggle dropdown
      </button>
      {isOpen && (
        <div
          ref={ref}
          style={{
            padding: '1rem',
            marginTop: '0.5rem',
            background: 'var(--c-surface-raised)',
            border: '1px solid var(--c-border)',
            borderRadius: '0.5rem'
          }}
        >
          Dropdown content - click outside to close
        </div>
      )}
    </div>
  );
}

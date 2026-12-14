'use client';

import { useKeyDown } from '@mountain-ui/react-hooks';
import { useState } from 'react';

export function KeyDownExample() {
  const [pressedKey, setPressedKey] = useState('');

  useKeyDown('Enter', () => setPressedKey('Enter'));
  useKeyDown('Escape', () => setPressedKey('Escape'));
  useKeyDown(' ', () => setPressedKey('Space'));

  return (
    <div data-testid='key-down-example'>
      <p style={{ fontSize: '0.875rem', color: 'var(--c-text-muted)' }}>
        Last key pressed: {pressedKey || 'none'}
      </p>
      <p style={{ fontSize: '0.75rem', color: 'var(--c-text-muted)' }}>
        Press Enter, Escape, or Space
      </p>
    </div>
  );
}

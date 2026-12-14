'use client';

import { sleep } from '@mountain-ui/utils';
import { useState } from 'react';

export function SleepExample() {
  const [status, setStatus] = useState('idle');

  const handleClick = async () => {
    setStatus('loading');
    await sleep(1000);
    setStatus('done');
  };

  return (
    <div
      data-testid='sleep-example'
      style={{ display: 'flex', gap: '0.75rem', flexDirection: 'column' }}
    >
      <button
        onClick={handleClick}
        disabled={status === 'loading'}
        style={{
          padding: '0.5rem 1rem',
          background: 'var(--c-accent)',
          border: 'none',
          borderRadius: '0.5rem',
          color: 'var(--c-surface)',
          cursor: 'pointer'
        }}
      >
        Wait 1 second
      </button>
      <p style={{ fontSize: '0.875rem', color: 'var(--c-text-muted)' }}>Status: {status}</p>
    </div>
  );
}

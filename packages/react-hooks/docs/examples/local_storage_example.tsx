'use client';

import { useLocalStorage } from '@mountain-ui/react-hooks';

export function LocalStorageExample() {
  const [name, setName] = useLocalStorage('user-name', 'Guest');

  return (
    <div
      data-testid='local-storage-example'
      style={{ display: 'flex', gap: '0.75rem', flexDirection: 'column' }}
    >
      <p style={{ fontSize: '0.875rem', color: 'var(--c-text-muted)' }}>Saved name: {name}</p>
      <input
        type='text'
        value={name}
        onChange={e => setName(e.target.value)}
        placeholder='Enter your name'
        style={{ padding: '0.5rem', border: '1px solid var(--c-border)', borderRadius: '0.5rem' }}
      />
    </div>
  );
}

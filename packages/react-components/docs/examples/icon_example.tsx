'use client';

export function IconExample() {
  return (
    <div data-testid='icon-example' style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
      <svg viewBox='0 0 24 24' fill='none' stroke='currentColor' width='24' height='24'>
        <path
          stroke-linecap='round'
          stroke-linejoin='round'
          stroke-width='2'
          d='M3 7v10a4 4 0 004 4h12a4 4 0 004-4V7a4 4 0 00-4-4H4a4 4 0 00-4 4z'
        />
      </svg>
      <svg viewBox='0 0 24 24' fill='none' stroke='currentColor' width='24' height='24'>
        <path
          stroke-linecap='round'
          stroke-linejoin='round'
          stroke-width='2'
          d='M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z'
        />
      </svg>
      <svg viewBox='0 0 24 24' fill='none' stroke='currentColor' width='24' height='24'>
        <path stroke-linecap='round' stroke-linejoin='round' stroke-width='2' d='M5 13l4 4L19 3' />
      </svg>
    </div>
  );
}

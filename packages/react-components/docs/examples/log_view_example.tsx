'use client';

export function LogViewExample() {
  return (
    <div
      data-testid='log-view-example'
      style={{
        height: '200px',
        width: '100%',
        overflow: 'auto',
        border: '1px solid var(--c-border)',
        borderRadius: '0.5rem',
        background: 'var(--c-surface-raised)',
        padding: '1rem'
      }}
    >
      <div style={{ fontFamily: 'var(--font-code)', fontSize: '0.875rem' }}>
        <div>[2024-01-01 10:00:00] Application started</div>
        <div>[2024-01-01 10:00:01] Component mounted</div>
        <div>[2024-01-01 10:00:02] User action performed</div>
      </div>
    </div>
  );
}

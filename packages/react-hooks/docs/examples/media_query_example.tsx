'use client';

import { useMediaQuery } from '@mountain-ui/react-hooks';

export function MediaQueryExample() {
  const isMobile = useMediaQuery('(max-width: 640px)');

  return (
    <div data-testid='media-query-example'>
      <p style={{ fontSize: '0.875rem', color: 'var(--c-text-muted)' }}>
        Viewport is {isMobile ? 'mobile' : 'desktop'} ({isMobile ? '\u2264 640px' : '> 640px'})
      </p>
    </div>
  );
}

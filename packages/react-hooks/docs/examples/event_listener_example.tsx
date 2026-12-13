'use client';

import { useEventListener } from '@mountain-ui/react-hooks';
import { useState } from 'react';

export function EventListenerExample() {
  const [count, setCount] = useState(0);

  useEventListener('keydown', event => {
    if (event.key === 'ArrowUp') {
      setCount(c => c + 1);
    }
  });

  return (
    <div data-testid='event-listener-example'>
      <p>Press the up arrow key to increment: {count}</p>
    </div>
  );
}

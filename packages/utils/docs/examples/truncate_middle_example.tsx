'use client';

import { truncateMiddle } from '@mountain-ui/utils';

export function TruncateMiddleExample() {
  const longString = 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ';

  return (
    <div data-testid='truncate-middle-example'>
      <p>Original: {longString}</p>
      <p>Truncated: {truncateMiddle(longString, 20)}</p>
    </div>
  );
}

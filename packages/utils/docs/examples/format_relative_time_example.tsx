'use client';

import { formatRelativeTime } from '@mountain-ui/utils';

export function FormatRelativeTimeExample() {
  const now = Date.now();

  return (
    <div data-testid='format-relative-time-example'>
      <ul>
        <li>5 minutes ago: {formatRelativeTime(now - 5 * 60 * 1000, now)}</li>
        <li>2 hours ago: {formatRelativeTime(now - 2 * 60 * 60 * 1000, now)}</li>
        <li>3 days ago: {formatRelativeTime(now - 3 * 24 * 60 * 60 * 1000, now)}</li>
        <li>1 week ago: {formatRelativeTime(now - 7 * 24 * 60 * 60 * 1000, now)}</li>
      </ul>
    </div>
  );
}

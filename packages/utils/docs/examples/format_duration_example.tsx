'use client';

import { formatDuration } from '@mountain-ui/utils';

export function FormatDurationExample() {
  const durations = [45000, 185000, 3661000, 90061000];

  return (
    <div data-testid='format-duration-example'>
      <ul>
        {durations.map((ms, i) => (
          <li key={i}>
            {ms}ms = <strong>{formatDuration(ms)}</strong>
          </li>
        ))}
      </ul>
    </div>
  );
}

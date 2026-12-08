const SECOND = 1_000;
const MINUTE = 60 * SECOND;
const HOUR = 60 * MINUTE;
const DAY = 24 * HOUR;

const padTwo = (value: number) => String(value).padStart(2, '0');

/**
 * Formats a duration in milliseconds with its two largest units, rounding down:
 * "45s", "3m 05s", "1h 02m", "2d 4h".
 * Negative, NaN and infinite durations format as "0s".
 *
 * @param ms Duration in milliseconds
 * @returns {string}
 */
function formatDuration(ms: number): string {
  if (!Number.isFinite(ms) || ms < 0) return '0s';

  const days = Math.floor(ms / DAY);
  const hours = Math.floor((ms % DAY) / HOUR);
  const minutes = Math.floor((ms % HOUR) / MINUTE);
  const seconds = Math.floor((ms % MINUTE) / SECOND);

  if (days > 0) return `${days}d ${hours}h`;
  if (hours > 0) return `${hours}h ${padTwo(minutes)}m`;
  if (minutes > 0) return `${minutes}m ${padTwo(seconds)}s`;
  return `${seconds}s`;
}

export default formatDuration;

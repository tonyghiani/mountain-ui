export interface FormatRelativeTimeOptions {
  /** Reference point the date is compared against. Defaults to the current time. */
  now?: Date;
  /** BCP 47 locale passed to `Intl.RelativeTimeFormat`. Defaults to the runtime locale. */
  locale?: string;
}

const JUST_NOW_THRESHOLD_SECONDS = 10;

const UNITS: [Intl.RelativeTimeFormatUnit, number][] = [
  ['year', 365 * 24 * 60 * 60],
  ['month', 30 * 24 * 60 * 60],
  ['week', 7 * 24 * 60 * 60],
  ['day', 24 * 60 * 60],
  ['hour', 60 * 60],
  ['minute', 60],
  ['second', 1]
];

/**
 * Formats a date relative to `now` with `Intl.RelativeTimeFormat`, using the largest unit
 * that fits and rounding toward zero: "3 minutes ago", "in 2 hours".
 * Dates less than 10 seconds away format as "just now".
 *
 * @param date Date, timestamp in milliseconds, or date string
 * @param options {FormatRelativeTimeOptions}
 * @returns {string}
 */
function formatRelativeTime(
  date: Date | number | string,
  { now = new Date(), locale }: FormatRelativeTimeOptions = {}
): string {
  const diffSeconds = (new Date(date).getTime() - now.getTime()) / 1_000;
  const absSeconds = Math.abs(diffSeconds);

  if (absSeconds < JUST_NOW_THRESHOLD_SECONDS) return 'just now';

  const [unit, unitSeconds] =
    UNITS.find(([, seconds]) => absSeconds >= seconds) ?? UNITS[UNITS.length - 1];
  const value = Math.trunc(diffSeconds / unitSeconds);

  return new Intl.RelativeTimeFormat(locale, { numeric: 'always' }).format(value, unit);
}

export default formatRelativeTime;

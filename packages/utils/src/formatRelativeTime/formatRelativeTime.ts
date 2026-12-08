/** Options for `formatRelativeTime`. */
export interface FormatRelativeTimeOptions {
  /** Reference point the date is compared against. Defaults to the current time. */
  now?: Date;
  /** BCP 47 locale passed to `Intl.RelativeTimeFormat`. Defaults to the runtime locale. */
  locale?: string;
}

const JUST_NOW_THRESHOLD_SECONDS = 10;

const MINUTE_SECONDS = 60;
const HOUR_SECONDS = 60 * MINUTE_SECONDS;
const DAY_SECONDS = 24 * HOUR_SECONDS;

const UNITS: [Intl.RelativeTimeFormatUnit, number][] = [
  ['year', 365 * DAY_SECONDS],
  ['month', 30 * DAY_SECONDS],
  ['week', 7 * DAY_SECONDS],
  ['day', DAY_SECONDS],
  ['hour', HOUR_SECONDS],
  ['minute', MINUTE_SECONDS],
  ['second', 1]
];

// Building an Intl formatter resolves the locale, which costs far more than formatting;
// lists format many rows with the same locale, so keep one formatter per locale.
const formatters = new Map<string | undefined, Intl.RelativeTimeFormat>();

function getFormatter(locale: string | undefined) {
  let formatter = formatters.get(locale);
  if (!formatter) {
    formatter = new Intl.RelativeTimeFormat(locale, { numeric: 'always' });
    formatters.set(locale, formatter);
  }
  return formatter;
}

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

  return getFormatter(locale).format(value, unit);
}

export default formatRelativeTime;

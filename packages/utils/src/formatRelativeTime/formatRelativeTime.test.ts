import formatRelativeTime from './formatRelativeTime';

const NOW = new Date('2026-12-08T12:00:00.000Z');

const secondsFromNow = (seconds: number) => new Date(NOW.getTime() + seconds * 1_000);

describe('formatRelativeTime', () => {
  test.each([
    [secondsFromNow(-9.999), 'just now'],
    [secondsFromNow(9.999), 'just now'],
    [secondsFromNow(-10), '10 seconds ago'],
    [secondsFromNow(-59.9), '59 seconds ago'],
    [secondsFromNow(-3 * 60), '3 minutes ago'],
    [secondsFromNow(2 * 3_600), 'in 2 hours'],
    [secondsFromNow(-36 * 3_600), '1 day ago'],
    [secondsFromNow(-14 * 86_400), '2 weeks ago'],
    [secondsFromNow(-60 * 86_400), '2 months ago'],
    [secondsFromNow(3 * 365 * 86_400), 'in 3 years']
  ])('formats %s relative to now as "%s"', (date, expected) => {
    expect(formatRelativeTime(date, { now: NOW, locale: 'en' })).toBe(expected);
  });

  test('accepts a timestamp and formats in the given locale', () => {
    expect(formatRelativeTime(NOW.getTime() - 3 * 60_000, { now: NOW, locale: 'it' })).toBe(
      '3 minuti fa'
    );
  });
});

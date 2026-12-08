import formatDuration from './formatDuration';

describe('formatDuration', () => {
  test.each([
    [0, '0s'],
    [45_000, '45s'],
    [59_999, '59s'],
    [60_000, '1m 00s'],
    [185_000, '3m 05s'],
    [3_599_999, '59m 59s'],
    [3_600_000, '1h 00m'],
    [3_720_000, '1h 02m'],
    [86_399_999, '23h 59m'],
    [86_400_000, '1d 0h'],
    [187_200_000, '2d 4h'],
    [-1, '0s'],
    [Number.NaN, '0s'],
    [Number.POSITIVE_INFINITY, '0s']
  ])('formats %d ms as %s', (ms, expected) => {
    expect(formatDuration(ms)).toBe(expected);
  });
});

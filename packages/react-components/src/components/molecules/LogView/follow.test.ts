import { getFollowingAfterScroll } from './follow';

describe('getFollowingAfterScroll', () => {
  it.each([
    { distanceFromBottom: 0, expected: true },
    { distanceFromBottom: 8, expected: true },
    { distanceFromBottom: 9, expected: false },
    { distanceFromBottom: 500, expected: false }
  ])(
    'returns $expected when following and $distanceFromBottom px from the bottom',
    ({ distanceFromBottom, expected }) => {
      const metrics = {
        scrollTop: 900 - distanceFromBottom,
        scrollHeight: 1000,
        clientHeight: 100
      };

      expect(getFollowingAfterScroll(true, metrics)).toBe(expected);
    }
  );

  it('does not start following when the user scrolls back to the bottom', () => {
    const metrics = { scrollTop: 900, scrollHeight: 1000, clientHeight: 100 };

    expect(getFollowingAfterScroll(false, metrics)).toBe(false);
  });
});

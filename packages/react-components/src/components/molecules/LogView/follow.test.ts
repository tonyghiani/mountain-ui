import { getFollowingAfterScroll } from './follow';

describe('getFollowingAfterScroll', () => {
  it('keeps following when a shorter text replaces the old one and the browser clamps the scroll', () => {
    // A 1000px log scrolled to the bottom is replaced by a 200px one: the browser clamps scrollTop to 100.
    const metrics = { scrollTop: 100, scrollHeight: 200, clientHeight: 100 };

    expect(getFollowingAfterScroll(true, metrics)).toBe(true);
  });

  it('keeps following when the new text is shorter than the view', () => {
    const metrics = { scrollTop: 0, scrollHeight: 100, clientHeight: 100 };

    expect(getFollowingAfterScroll(true, metrics)).toBe(true);
  });

  it('stops following when the user scrolls up away from the bottom', () => {
    const metrics = { scrollTop: 500, scrollHeight: 1000, clientHeight: 100 };

    expect(getFollowingAfterScroll(true, metrics)).toBe(false);
  });

  it('does not start following when the user scrolls back to the bottom', () => {
    const metrics = { scrollTop: 900, scrollHeight: 1000, clientHeight: 100 };

    expect(getFollowingAfterScroll(false, metrics)).toBe(false);
  });
});

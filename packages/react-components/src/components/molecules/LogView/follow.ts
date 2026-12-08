/**
 * Scroll position of the log container, read from the element on scroll.
 */
export interface ScrollMetrics {
  scrollTop: number;
  scrollHeight: number;
  clientHeight: number;
}

// Browsers report fractional scroll positions on zoomed or high-density screens,
// so the bottom is never matched exactly.
const BOTTOM_THRESHOLD_PX = 8;

/**
 * Whether the log keeps following after a scroll event.
 * Scrolling away from the bottom stops following. Reaching the bottom again does not resume it:
 * only the "Jump to end" button does, so a reader who scrolls near the end is not dragged along.
 */
export function getFollowingAfterScroll(
  isFollowing: boolean,
  { scrollTop, scrollHeight, clientHeight }: ScrollMetrics
) {
  const distanceFromBottom = scrollHeight - clientHeight - scrollTop;

  return isFollowing && distanceFromBottom <= BOTTOM_THRESHOLD_PX;
}

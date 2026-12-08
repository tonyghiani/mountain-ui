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
export function getFollowingAfterScroll(isFollowing: boolean, metrics: ScrollMetrics) {
  // Checked before reading the metrics: reading them from the DOM can force a layout of the whole log.
  if (!isFollowing) {
    return false;
  }

  const distanceFromBottom = metrics.scrollHeight - metrics.clientHeight - metrics.scrollTop;

  return distanceFromBottom <= BOTTOM_THRESHOLD_PX;
}

const SCROLL_UP_KEYS = new Set(['ArrowUp', 'PageUp', 'Home']);

/**
 * Whether a key pressed on the focused log scrolls it up.
 */
export function isScrollUpKey(key: string) {
  return SCROLL_UP_KEYS.has(key);
}

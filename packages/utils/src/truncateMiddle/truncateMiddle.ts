const ELLIPSIS = '…';

/**
 * Shortens a string to at most `maxLength` characters by replacing its middle with "…",
 * keeping the start and the end. Returns the string unchanged when it fits, and an empty
 * string when `maxLength` is below 1 or NaN.
 * Lengths are counted in UTF-16 code units, like `String.prototype.length`.
 *
 * @param text String to shorten
 * @param maxLength Maximum length of the result, ellipsis included
 * @returns {string}
 */
function truncateMiddle(text: string, maxLength: number): string {
  // A width-derived limit can be fractional; no character fits in the fraction.
  const limit = Math.floor(maxLength);
  if (text.length <= limit) return text;
  if (!(limit >= 1)) return '';

  const keptLength = limit - ELLIPSIS.length;
  const startLength = Math.ceil(keptLength / 2);
  const endLength = keptLength - startLength;

  return text.slice(0, startLength) + ELLIPSIS + text.slice(text.length - endLength);
}

export default truncateMiddle;

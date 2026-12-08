import truncateMiddle from './truncateMiddle';

describe('truncateMiddle', () => {
  test.each([
    ['abcdef', 6, 'abcdef'],
    ['abcdef', 10, 'abcdef'],
    ['abcdefghij', 5, 'ab…ij'],
    ['abcdefghij', 6, 'abc…ij'],
    ['abcdefghij', 2, 'a…'],
    ['abcdefghij', 1, '…'],
    ['abcdefghij', 0, '']
  ])('truncates "%s" to at most %d characters as "%s"', (text, maxLength, expected) => {
    const result = truncateMiddle(text, maxLength);

    expect(result).toBe(expected);
    expect(result.length).toBeLessThanOrEqual(Math.max(maxLength, 0));
  });
});

import truncateMiddle from './truncateMiddle';

describe('truncateMiddle', () => {
  test.each([
    ['abcdef', 6, 'abcdef'],
    ['abcdefghij', 5, 'ab…ij'],
    ['abcdefghij', 6, 'abc…ij'],
    ['abcdefghij', 2, 'a…'],
    ['abcdefghij', 1, '…'],
    ['abcdefghij', 0, ''],
    ['abcdefghij', 5.5, 'ab…ij'],
    ['abcdefghij', Number.NaN, '']
  ])('truncates "%s" to at most %d characters as "%s"', (text, maxLength, expected) => {
    expect(truncateMiddle(text, maxLength)).toBe(expected);
  });
});

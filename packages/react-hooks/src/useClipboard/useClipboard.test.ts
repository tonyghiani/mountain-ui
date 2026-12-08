import { vi } from 'vitest';

import { act, renderHook } from '@testing-library/react';

import useClipboard from './useClipboard';

describe('useClipboard hook', () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.useRealTimers();
    vi.unstubAllGlobals();
  });

  it('copies the text and resets isCopied after the delay', async () => {
    const writeText = vi.fn().mockResolvedValue(undefined);
    vi.stubGlobal('navigator', { clipboard: { writeText } });
    const { result } = renderHook(() => useClipboard({ resetAfterMs: 500 }));

    await act(async () => {
      await expect(result.current.copy('hello')).resolves.toBe(true);
    });

    expect(writeText).toHaveBeenCalledWith('hello');
    expect(result.current.isCopied).toBe(true);

    act(() => vi.advanceTimersByTime(499));
    expect(result.current.isCopied).toBe(true);
    act(() => vi.advanceTimersByTime(1));
    expect(result.current.isCopied).toBe(false);
  });

  it('sets an error instead of throwing when the clipboard API is missing', async () => {
    vi.stubGlobal('navigator', {});
    const { result } = renderHook(() => useClipboard());

    await act(async () => {
      await expect(result.current.copy('hello')).resolves.toBe(false);
    });

    expect(result.current.isCopied).toBe(false);
    expect(result.current.error).toBeInstanceOf(Error);
  });

  it('keeps the result of the latest copy when an earlier one settles after it', async () => {
    let rejectFirstCopy: (reason: Error) => void = () => {};
    const writeText = vi
      .fn()
      .mockReturnValueOnce(new Promise<void>((_resolve, reject) => (rejectFirstCopy = reject)))
      .mockResolvedValueOnce(undefined);
    vi.stubGlobal('navigator', { clipboard: { writeText } });
    const { result } = renderHook(() => useClipboard({ resetAfterMs: 500 }));

    let firstCopy: Promise<boolean> = Promise.resolve(false);
    await act(async () => {
      firstCopy = result.current.copy('first');
      await result.current.copy('second');
    });
    await act(async () => {
      rejectFirstCopy(new Error('denied'));
      await firstCopy;
    });

    expect(result.current.isCopied).toBe(true);
    expect(result.current.error).toBeNull();
  });
});

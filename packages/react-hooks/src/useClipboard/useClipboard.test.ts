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
});

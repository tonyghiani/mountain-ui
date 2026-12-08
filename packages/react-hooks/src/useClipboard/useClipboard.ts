import { useCallback, useEffect, useRef, useState } from 'react';

/** Options for `useClipboard`. */
export interface UseClipboardOptions {
  /** Time in milliseconds after which `isCopied` goes back to false. Defaults to 2 000. */
  resetAfterMs?: number;
}

/** State and action returned by `useClipboard`. */
export interface UseClipboardResult {
  /** Writes the text to the clipboard and resolves to whether it succeeded. Never rejects. */
  copy: (text: string) => Promise<boolean>;
  /** True from a successful copy until `resetAfterMs` has passed. */
  isCopied: boolean;
  /** The reason the last copy failed, `null` after a successful one. */
  error: Error | null;
}

/**
 * Copies text with `navigator.clipboard.writeText` and reports whether it worked.
 *
 * @param options {UseClipboardOptions}
 * @returns {UseClipboardResult}
 */
function useClipboard({ resetAfterMs = 2_000 }: UseClipboardOptions = {}): UseClipboardResult {
  const [isCopied, setIsCopied] = useState(false);
  const [error, setError] = useState<Error | null>(null);
  const resetTimerRef = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  // Copies can overlap and settle out of order; only the latest one may update the state.
  const latestCopyIdRef = useRef(0);

  useEffect(
    () => () => {
      // Invalidates a copy still in flight so it cannot start a timer after unmount.
      latestCopyIdRef.current += 1;
      clearTimeout(resetTimerRef.current);
    },
    []
  );

  const copy = useCallback(
    async (text: string) => {
      const copyId = ++latestCopyIdRef.current;
      clearTimeout(resetTimerRef.current);

      if (typeof navigator === 'undefined' || !navigator.clipboard?.writeText) {
        setIsCopied(false);
        setError(new Error('The Clipboard API is not available in this context.'));
        return false;
      }

      try {
        await navigator.clipboard.writeText(text);
        if (copyId !== latestCopyIdRef.current) {
          return true;
        }

        setError(null);
        setIsCopied(true);
        resetTimerRef.current = setTimeout(() => setIsCopied(false), resetAfterMs);
        return true;
      } catch (copyError) {
        if (copyId !== latestCopyIdRef.current) {
          return false;
        }

        setIsCopied(false);
        setError(copyError instanceof Error ? copyError : new Error(String(copyError)));
        return false;
      }
    },
    [resetAfterMs]
  );

  return { copy, isCopied, error };
}

export default useClipboard;

import { useCallback, useEffect, useRef, useState } from 'react';

export interface UseClipboardOptions {
  /** Time in milliseconds after which `isCopied` goes back to false. Defaults to 2 000. */
  resetAfterMs?: number;
}

export interface UseClipboardResult {
  /** Writes the text to the clipboard and resolves to whether it succeeded. Never rejects. */
  copy: (text: string) => Promise<boolean>;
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

  useEffect(() => () => clearTimeout(resetTimerRef.current), []);

  const copy = useCallback(
    async (text: string) => {
      clearTimeout(resetTimerRef.current);

      try {
        if (typeof navigator === 'undefined' || !navigator.clipboard?.writeText) {
          throw new Error('The Clipboard API is not available in this context.');
        }

        await navigator.clipboard.writeText(text);
        setError(null);
        setIsCopied(true);
        resetTimerRef.current = setTimeout(() => setIsCopied(false), resetAfterMs);
        return true;
      } catch (copyError) {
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

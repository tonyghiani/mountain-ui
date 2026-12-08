import { vi } from 'vitest';

import { act, renderHook } from '@testing-library/react';

import useDarkMode from './useDarkMode';

type Listener = (_event: { matches: boolean }) => void;

/** A system colour scheme preference that can be changed, with its live listeners exposed. */
const makeColorScheme = () => {
  const listeners = new Set<Listener>();
  const queryList = {
    matches: false,
    addListener: (listener: Listener) => listeners.add(listener),
    removeListener: (listener: Listener) => listeners.delete(listener),
    addEventListener: (_type: string, listener: Listener) => listeners.add(listener),
    removeEventListener: (_type: string, listener: Listener) => listeners.delete(listener)
  };

  const setPrefersDark = (matches: boolean) => {
    queryList.matches = matches;
    listeners.forEach(listener => listener({ matches }));
  };

  vi.stubGlobal('matchMedia', () => queryList);

  return { listeners, setPrefersDark };
};

describe('useDarkMode hook', () => {
  afterEach(() => {
    localStorage.clear();
    document.body.className = '';
    vi.unstubAllGlobals();
  });

  it('should apply the passed class to the document body when dark mode is enabled', () => {
    makeColorScheme();
    const { result } = renderHook(() => useDarkMode({ darkModeClassName: 'dark-mode' }));
    const [, setDarkMode] = result.current;

    act(() => {
      setDarkMode(true);
    });

    expect(window.document.body.classList.contains('dark-mode')).toBe(true);

    act(() => {
      setDarkMode(false);
    });

    expect(window.document.body.classList.contains('dark-mode')).toBe(false);
  });

  it('follows a dark system preference and stores nothing without an explicit choice', () => {
    makeColorScheme().setPrefersDark(true);

    // Two instances, because they sync through storage events and must not persist a value that way.
    const { result } = renderHook(() => [useDarkMode(), useDarkMode()]);

    expect(result.current.map(([isDarkMode]) => isDarkMode)).toEqual([true, true]);
    expect(document.body.classList.contains('dark-mode')).toBe(true);
    expect(localStorage.getItem('prefers-dark-mode')).toBeNull();
  });

  it('keeps a stored choice when the system preference changes', () => {
    const { listeners, setPrefersDark } = makeColorScheme();
    localStorage.setItem('prefers-dark-mode', 'false');
    const { result, unmount } = renderHook(() => useDarkMode());

    act(() => setPrefersDark(true));

    expect(result.current[0]).toBe(false);
    expect(localStorage.getItem('prefers-dark-mode')).toBe('false');

    unmount();

    expect(listeners.size).toBe(0);
  });
});

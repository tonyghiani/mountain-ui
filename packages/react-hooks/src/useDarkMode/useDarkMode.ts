import { useEffect } from 'react';

import useLocalStorage from '../useLocalStorage';
import usePrefersDarkMode from '../usePrefersDarkMode';

export interface UseDarkModeProps {
  darkModeClassName?: string;
  storageKey?: string;
  node?: HTMLElement;
}

/**
 * Follows the system colour scheme until the setter is called, which stores an explicit choice.
 *
 * @param {UseDarkModeProps} options
 */
function useDarkMode({
  darkModeClassName = 'dark-mode',
  storageKey = 'prefers-dark-mode',
  node
}: UseDarkModeProps = {}): [boolean, (_isDark: boolean) => void] {
  const prefersDarkMode = usePrefersDarkMode();

  const [storedMode, setMode] = useLocalStorage(storageKey);
  const isDarkMode: boolean = storedMode ?? prefersDarkMode;

  const setClassName = (isDark: boolean) => {
    const element = node || window.document.body;
    const classAction = isDark ? 'add' : 'remove';
    element.classList[classAction](darkModeClassName);
  };

  const setDarkMode = (isDark: boolean) => {
    setClassName(isDark);
    setMode(isDark);
  };

  useEffect(() => {
    setClassName(isDarkMode);
  }, [isDarkMode]);

  return [isDarkMode, setDarkMode];
}

export default useDarkMode;

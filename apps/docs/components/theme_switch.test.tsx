import React, { act } from 'react';
import { hydrateRoot } from 'react-dom/client';
import type { Root } from 'react-dom/client';
import { renderToString } from 'react-dom/server';

import { ThemeSwitch } from './theme_switch';

const ACT_ENVIRONMENT = globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean };
ACT_ENVIRONMENT.IS_REACT_ACT_ENVIRONMENT = true;

describe('ThemeSwitch', () => {
  it('hydrates a stored preference and toggles it without a mismatch', async () => {
    const container = document.createElement('div');
    container.innerHTML = renderToString(<ThemeSwitch />);
    document.body.append(container);
    window.localStorage.setItem('prefers-dark-mode', 'true');

    const consoleError = vi.spyOn(console, 'error').mockImplementation(() => {});
    let root: Root | undefined;

    try {
      await act(async () => {
        root = hydrateRoot(container, <ThemeSwitch />);
      });

      const hydrationErrors = consoleError.mock.calls.filter(call =>
        String(call[0]).toLowerCase().includes('hydrat')
      );
      expect(hydrationErrors).toEqual([]);
      const button = container.querySelector('button');
      expect(button?.getAttribute('aria-pressed')).toBe('true');
      expect(button?.textContent).toBe('Dark theme');

      await act(async () => {
        button?.dispatchEvent(new MouseEvent('click', { bubbles: true }));
      });

      expect(button?.getAttribute('aria-pressed')).toBe('false');
      expect(window.localStorage.getItem('prefers-dark-mode')).toBe('false');
      expect(document.body.classList.contains('dark')).toBe(false);
    } finally {
      await act(async () => root?.unmount());
      consoleError.mockRestore();
      container.remove();
      window.localStorage.clear();
      document.body.classList.remove('dark');
    }
  });
});

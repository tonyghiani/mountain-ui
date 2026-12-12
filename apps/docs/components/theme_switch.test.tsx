import React, { act } from 'react';
import { hydrateRoot } from 'react-dom/client';
import type { Root } from 'react-dom/client';
import { renderToString } from 'react-dom/server';

import { ThemeSwitch } from './theme_switch';

const ACT_ENVIRONMENT = globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean };
ACT_ENVIRONMENT.IS_REACT_ACT_ENVIRONMENT = true;

describe('ThemeSwitch', () => {
  it('hydrates without a mismatch when dark mode is stored', async () => {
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
      expect(container.querySelector('button')?.getAttribute('aria-pressed')).toBe('true');
      expect(container.querySelector('button')?.textContent).toBe('Dark theme');
    } finally {
      await act(async () => root?.unmount());
      consoleError.mockRestore();
      container.remove();
      window.localStorage.clear();
      document.body.classList.remove('dark');
    }
  });
});

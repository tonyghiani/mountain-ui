import type { Decorator, Preview } from '@storybook/react';
import { useEffect } from 'storybook/preview-api';

import '../src/styles/tailwind.base.css';

/** Puts the toolbar's theme on <html>, so the story, its dialogs and the page behind them follow it. */
const withTheme: Decorator = (Story, { globals }) => {
  useEffect(() => {
    document.documentElement.dataset.theme = globals.theme;
  }, [globals.theme]);

  return Story();
};

const preview: Preview = {
  decorators: [withTheme],
  globalTypes: {
    theme: {
      description: 'Colour theme',
      toolbar: {
        title: 'Theme',
        items: [
          { value: 'light', title: 'Light', icon: 'sun' },
          { value: 'dark', title: 'Dark', icon: 'moon' }
        ],
        dynamicTitle: true
      }
    }
  },
  initialGlobals: {
    theme: 'light'
  },
  parameters: {
    controls: {
      exclude: ['as', 'ref', 'key'],
      expanded: true,
      matchers: {
        date: /Date$/
      }
    },
    // The theme switch paints the background.
    backgrounds: {
      disable: true
    }
  }
};

export default preview;

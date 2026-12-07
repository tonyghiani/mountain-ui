import type { StorybookConfig } from '@storybook/react-vite';

const config: StorybookConfig = {
  stories: ['../src/**/*.stories.@(js|jsx|mjs|ts|tsx|mdx)'],

  addons: ['@storybook/addon-links', '@storybook/addon-docs', '@storybook/addon-a11y'],

  framework: '@storybook/react-vite',

  docs: {},

  typescript: {
    reactDocgen: 'react-docgen-typescript'
  },

  staticDirs: ['./']
};
export default config;

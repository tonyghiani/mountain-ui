import React from 'react';
import { Meta, StoryObj } from '@storybook/react';

import { DarkModeExample } from '../../../react-components/docs/examples/dark_mode_example';

const meta = {
  title: 'Hooks/useDarkMode',
  component: DarkModeExample
} satisfies Meta<typeof DarkModeExample>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Main: Story = {
  render: () => <DarkModeExample />
};

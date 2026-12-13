import React from 'react';
import { Meta, StoryObj } from '@storybook/react';

import { AppShellExample } from '../../../../docs/examples/app_shell_example';
import { MntAppShell } from './AppShell';

const meta = {
  title: 'Molecules/MntAppShell',
  component: MntAppShell,
  tags: ['autodocs'],
  parameters: { layout: 'fullscreen' }
} satisfies Meta<typeof MntAppShell>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Main: Story = {
  render: () => <AppShellExample />
};

export const WithoutNavigation: Story = {
  args: {
    header: <div className='px-4 py-3 font-semibold'>Mountain UI</div>,
    children: <div className='p-4'>The main area takes the full width.</div>
  }
};

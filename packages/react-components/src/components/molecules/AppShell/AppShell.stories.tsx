import React from 'react';
import { Meta, StoryObj } from '@storybook/react';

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
  args: {
    navigationLabel: 'Main',
    header: <div className='px-4 py-3 font-semibold'>Mountain UI</div>,
    navigation: (
      <>
        <MntAppShell.NavItem href='#overview' isActive>
          Overview
        </MntAppShell.NavItem>
        <MntAppShell.NavItem href='#runs' badge={3}>
          Runs
        </MntAppShell.NavItem>
        <MntAppShell.NavItem onClick={() => {}}>Settings</MntAppShell.NavItem>
      </>
    ),
    footer: <div className='px-4 py-2 text-caption'>Connected</div>,
    children: (
      <div className='p-4'>
        {Array.from({ length: 60 }, (_, index) => (
          <p key={index}>Main content line {index + 1}. Only this area scrolls.</p>
        ))}
      </div>
    )
  }
};

export const WithoutNavigation: Story = {
  args: {
    header: <div className='px-4 py-3 font-semibold'>Mountain UI</div>,
    children: <div className='p-4'>The main area takes the full width.</div>
  }
};

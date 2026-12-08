import React from 'react';
import { Meta, StoryObj } from '@storybook/react';

import { MntButton } from '../Button';

import { MntEmptyState } from './EmptyState';

const meta = {
  title: 'Atoms/MntEmptyState',
  component: MntEmptyState,
  tags: ['autodocs']
} satisfies Meta<typeof MntEmptyState>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Main: Story = {
  args: {
    title: 'No runs yet',
    description: 'Runs show up here as soon as the first job starts.'
  }
};

export const WithIconAndAction: Story = {
  args: {
    title: 'No runs yet',
    description: 'Runs show up here as soon as the first job starts.',
    icon: '⛰️',
    action: <MntButton>Start a run</MntButton>
  }
};

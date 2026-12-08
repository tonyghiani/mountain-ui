import React from 'react';
import { Meta, StoryObj } from '@storybook/react';

import { MntButton } from '../Button';
import { MntBox } from '../Layout';

import { MntAlert } from './Alert';

const meta = {
  title: 'Atoms/MntAlert',
  component: MntAlert,
  tags: ['autodocs']
} satisfies Meta<typeof MntAlert>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Main: Story = {
  args: {
    color: 'info',
    title: 'A new version is available',
    children: 'Reload the page to get the latest changes.'
  }
};

export const Color: Story = {
  args: {
    title: 'Alert title',
    children: 'Some details about what happened.'
  },
  render: args => (
    <MntBox className='flex flex-col gap-4'>
      <MntAlert {...args} color='info' />
      <MntAlert {...args} color='success' />
      <MntAlert {...args} color='warning' />
      <MntAlert {...args} color='danger' />
    </MntBox>
  )
};

export const WithActionsAndDismiss: Story = {
  args: {
    color: 'danger',
    title: 'The job failed',
    children: 'The last run stopped after 3 minutes.',
    actions: (
      <MntButton size='s' color='danger'>
        Retry
      </MntButton>
    ),
    onDismiss: () => {}
  }
};

import React from 'react';
import { Meta, StoryObj } from '@storybook/react';

import { MntBox } from '../Layout';

import { MntSpinner } from './Spinner';

const meta = {
  title: 'Atoms/MntSpinner',
  component: MntSpinner,
  tags: ['autodocs']
} satisfies Meta<typeof MntSpinner>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Main: Story = {
  args: {
    size: 'm',
    label: 'Loading'
  }
};

export const Size: Story = {
  render: args => (
    <MntBox className='flex items-center gap-4 text-blue-600'>
      <MntSpinner {...args} size='s' />
      <MntSpinner {...args} size='m' />
      <MntSpinner {...args} size='l' />
    </MntBox>
  )
};

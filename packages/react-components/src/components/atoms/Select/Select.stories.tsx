import React from 'react';
import { Meta, StoryObj } from '@storybook/react';

import { MntGrid } from '../Layout';

import { MntSelect, type MntSelectOption } from './Select';

const OPTIONS: MntSelectOption[] = [
  { value: 'alps', label: 'Alps' },
  { value: 'andes', label: 'Andes' },
  { value: 'himalaya', label: 'Himalaya' },
  { value: 'rockies', label: 'Rockies', disabled: true }
];

const meta = {
  title: 'Atoms/MntSelect',
  component: MntSelect,
  tags: ['autodocs']
} satisfies Meta<typeof MntSelect>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Main: Story = {
  args: {
    'aria-label': 'Mountain range',
    options: OPTIONS,
    size: 'm',
    status: 'default'
  }
};

export const Size: Story = {
  args: { options: OPTIONS },
  render: () => (
    <MntGrid columns={5}>
      <MntSelect aria-label='xs' size='xs' options={OPTIONS} />
      <MntSelect aria-label='s' size='s' options={OPTIONS} />
      <MntSelect aria-label='m' size='m' options={OPTIONS} />
      <MntSelect aria-label='l' size='l' options={OPTIONS} />
      <MntSelect aria-label='xl' size='xl' options={OPTIONS} />
    </MntGrid>
  )
};

export const Status: Story = {
  args: { options: OPTIONS },
  render: () => (
    <MntGrid columns={4}>
      <MntSelect aria-label='Default' status='default' options={OPTIONS} />
      <MntSelect aria-label='Success' status='success' options={OPTIONS} />
      <MntSelect aria-label='Warning' status='warning' options={OPTIONS} />
      <MntSelect aria-label='Error' status='error' options={OPTIONS} />
    </MntGrid>
  )
};

export const Multiple: Story = {
  args: {
    'aria-label': 'Mountain ranges',
    defaultValue: ['alps', 'andes'],
    multiple: true,
    options: OPTIONS
  }
};

export const Disabled: Story = {
  args: {
    'aria-label': 'Disabled',
    disabled: true,
    options: OPTIONS
  }
};

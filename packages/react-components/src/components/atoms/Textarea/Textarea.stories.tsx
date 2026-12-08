import React from 'react';
import { Meta, StoryObj } from '@storybook/react';

import { MntGrid } from '../Layout';

import { MntTextarea } from './Textarea';

const meta = {
  title: 'Atoms/MntTextarea',
  component: MntTextarea,
  tags: ['autodocs']
} satisfies Meta<typeof MntTextarea>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Main: Story = {
  args: {
    'aria-label': 'Description',
    placeholder: 'Describe the change',
    rows: 3,
    size: 'm',
    status: 'default'
  }
};

export const Size: Story = {
  render: () => (
    <MntGrid columns={5}>
      <MntTextarea aria-label='xs' size='xs' placeholder='Textarea with xs size' />
      <MntTextarea aria-label='s' size='s' placeholder='Textarea with s size' />
      <MntTextarea aria-label='m' size='m' placeholder='Textarea with m size' />
      <MntTextarea aria-label='l' size='l' placeholder='Textarea with l size' />
      <MntTextarea aria-label='xl' size='xl' placeholder='Textarea with xl size' />
    </MntGrid>
  )
};

export const Status: Story = {
  render: () => (
    <MntGrid columns={4}>
      <MntTextarea aria-label='Default' status='default' placeholder='Default status' />
      <MntTextarea aria-label='Success' status='success' placeholder='Success status' />
      <MntTextarea aria-label='Warning' status='warning' placeholder='Warning status' />
      <MntTextarea aria-label='Error' status='error' placeholder='Error status' />
    </MntGrid>
  )
};

export const Disabled: Story = {
  args: {
    'aria-label': 'Disabled',
    defaultValue: 'This textarea cannot be edited',
    disabled: true
  }
};

import React from 'react';
import { Meta, StoryObj } from '@storybook/react';

import { MntGrid } from '../Layout';

import { MntInput } from './Input';

const meta = {
  title: 'Atoms/MntInput',
  component: MntInput,
  tags: ['autodocs']
} satisfies Meta<typeof MntInput>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Main: Story = {
  args: {
    caption: '',
    label: 'Input label',
    size: 'm',
    status: 'default'
  }
};

export const Size: Story = {
  render: () => (
    <MntGrid className='grid-cols-5'>
      <MntInput size='xs' aria-label='Input with xs size' placeholder='Input with xs size' />
      <MntInput size='s' aria-label='Input with s size' placeholder='Input with s size' />
      <MntInput size='m' aria-label='Input with m size' placeholder='Input with m size' />
      <MntInput size='l' aria-label='Input with l size' placeholder='Input with l size' />
      <MntInput size='xl' aria-label='Input with xl size' placeholder='Input with xl size' />
    </MntGrid>
  )
};

export const Status: Story = {
  render: () => (
    <MntGrid columns={4}>
      <MntInput
        status='default'
        aria-label='Input with default status'
        placeholder='Input with default status'
      />
      <MntInput
        status='success'
        aria-label='Input with success status'
        placeholder='Input with success status'
      />
      <MntInput
        status='warning'
        aria-label='Input with warning status'
        placeholder='Input with warning status'
      />
      <MntInput
        status='error'
        aria-label='Input with error status'
        placeholder='Input with error status'
      />
    </MntGrid>
  )
};

export const Decoration: Story = {
  render: () => (
    <MntGrid columns={4}>
      <MntInput
        value={30}
        type='number'
        status='success'
        label='Age'
        caption='Your age was correctly saved'
      />
      <MntInput
        value='Marco Antonio Ghiani'
        status='error'
        label='Name'
        caption='Oh no, your name seems too long!'
      />
      <MntInput
        value='Marco Antonio Ghiani'
        status='warning'
        label='Name'
        caption='Oh no, your name seems too long!'
      />
    </MntGrid>
  )
};

export const CustomClasses: Story = {
  render: () => (
    <MntGrid columns={4}>
      <MntInput
        value='Marco Antonio Ghiani'
        containerClassName='[--text-input:var(--color-purple-500)] [--bg-input:var(--color-purple-50)]'
        label='Name'
        caption='Oh no, your name seems too long!'
      />
      <MntInput
        value='Marco Antonio Ghiani'
        containerClassName=''
        label='Name'
        caption='Oh no, your name seems too long!'
      />
    </MntGrid>
  )
};

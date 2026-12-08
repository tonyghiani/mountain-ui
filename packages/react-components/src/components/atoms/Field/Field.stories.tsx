import React from 'react';
import { Meta, StoryObj } from '@storybook/react';

import { MntInput } from '../Input';
import { MntGrid } from '../Layout';
import { MntSelect } from '../Select';
import { MntTextarea } from '../Textarea';

import { MntField } from './Field';

const meta = {
  title: 'Atoms/MntField',
  component: MntField,
  tags: ['autodocs']
} satisfies Meta<typeof MntField>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Main: Story = {
  args: {
    label: 'Name',
    hint: 'As it appears on your profile',
    required: true,
    children: <MntInput placeholder='Jane Doe' />
  }
};

export const WithError: Story = {
  args: {
    label: 'Name',
    error: 'The name must be at most 40 characters',
    children: <MntInput status='error' defaultValue='A name far longer than this field accepts' />
  }
};

export const Controls: Story = {
  args: { label: 'Controls', children: <MntInput /> },
  render: () => (
    <MntGrid columns={3}>
      <MntField label='Title' hint='A short summary'>
        <MntInput />
      </MntField>
      <MntField label='Description' required>
        <MntTextarea rows={4} />
      </MntField>
      <MntField label='Range' error='Pick a range'>
        <MntSelect
          status='error'
          options={[
            { value: 'alps', label: 'Alps' },
            { value: 'andes', label: 'Andes' }
          ]}
        />
      </MntField>
    </MntGrid>
  )
};

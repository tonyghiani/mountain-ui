import React from 'react';
import { Meta, StoryObj } from '@storybook/react';

import { MntGrid } from '../Layout';

import { MntCheckbox } from './Checkbox';

const meta = {
  title: 'Atoms/MntCheckbox',
  component: MntCheckbox,
  tags: ['autodocs']
} satisfies Meta<typeof MntCheckbox>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Main: Story = {
  args: {
    label: 'Send me a summary by email',
    indeterminate: false,
    disabled: false
  }
};

export const States: Story = {
  render: () => (
    <MntGrid columns={4}>
      <MntCheckbox label='Unchecked' />
      <MntCheckbox label='Checked' defaultChecked />
      <MntCheckbox label='Indeterminate' indeterminate />
      <MntCheckbox label='Disabled' disabled />
    </MntGrid>
  )
};

export const ChildrenLabel: Story = {
  render: () => (
    <MntCheckbox>
      I accept the <strong>terms of use</strong>
    </MntCheckbox>
  )
};

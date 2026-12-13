import React from 'react';
import { Meta, StoryObj } from '@storybook/react';

import { ModalExample } from '../../../../docs/examples/modal_example';
import { MntModal } from './Modal';

const meta = {
  title: 'Molecules/MntModal',
  component: MntModal,
  tags: ['autodocs']
} satisfies Meta<typeof MntModal>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Main: Story = {
  args: { 'aria-label': 'Field notes' },
  render: () => <ModalExample />
};

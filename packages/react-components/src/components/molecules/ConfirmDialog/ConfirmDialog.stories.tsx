import React, { useState } from 'react';
import { useBoolean } from '@mountain-ui/react-hooks';
import { Meta, StoryObj } from '@storybook/react';
import { MntButton } from 'src/components/atoms';

import { MntConfirmDialog } from './ConfirmDialog';

const meta = {
  title: 'Molecules/MntConfirmDialog',
  component: MntConfirmDialog,
  tags: ['autodocs']
} satisfies Meta<typeof MntConfirmDialog>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Main: Story = {
  args: {
    isOpen: false,
    title: 'Publish the changes?',
    message: 'Everyone with access will see them right away.',
    confirmLabel: 'Publish',
    onConfirm: () => {},
    onCancel: () => {}
  },
  render: args => {
    const [isOpen, { on, off }] = useBoolean();

    return (
      <>
        <MntButton onClick={on}>Open dialog</MntButton>
        <MntConfirmDialog {...args} isOpen={isOpen} onConfirm={off} onCancel={off} />
      </>
    );
  }
};

export const Destructive: Story = {
  args: {
    isOpen: false,
    title: 'Delete the run?',
    message: 'Its logs and artifacts are deleted too. This cannot be undone.',
    confirmLabel: 'Delete',
    color: 'danger',
    onConfirm: () => {},
    onCancel: () => {}
  },
  render: args => {
    const [isOpen, { on, off }] = useBoolean();
    const [isConfirming, setIsConfirming] = useState(false);

    const confirm = () => {
      setIsConfirming(true);
      setTimeout(() => {
        setIsConfirming(false);
        off();
      }, 2_000);
    };

    return (
      <>
        <MntButton color='danger' onClick={on}>
          Delete run
        </MntButton>
        <MntConfirmDialog
          {...args}
          isOpen={isOpen}
          isConfirming={isConfirming}
          onConfirm={confirm}
          onCancel={off}
        />
      </>
    );
  }
};

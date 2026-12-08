import React from 'react';
import { Meta, StoryObj } from '@storybook/react';
import { MntBox, MntButton } from 'src/components/atoms';

import { MntToastColor, MntToastProvider, useMntToast } from './Toast';

const meta = {
  title: 'Molecules/MntToast',
  component: MntToastProvider,
  tags: ['autodocs']
} satisfies Meta<typeof MntToastProvider>;

export default meta;
type Story = StoryObj<typeof meta>;

const COLORS: MntToastColor[] = ['info', 'success', 'warning', 'danger'];

const ToastTriggers = () => {
  const { show } = useMntToast();

  return (
    <MntBox className='flex flex-wrap gap-2'>
      {COLORS.map(color => (
        <MntButton
          key={color}
          onClick={() =>
            show({ title: `A ${color} toast`, message: 'It goes away after 5 seconds.', color })
          }
        >
          Show {color}
        </MntButton>
      ))}
      <MntButton
        variant='outline'
        onClick={() =>
          show({ title: 'A sticky toast', message: 'Dismiss it yourself.', durationMs: null })
        }
      >
        Show sticky
      </MntButton>
    </MntBox>
  );
};

export const Main: Story = {
  args: {},
  render: args => (
    <MntToastProvider {...args}>
      <ToastTriggers />
    </MntToastProvider>
  )
};

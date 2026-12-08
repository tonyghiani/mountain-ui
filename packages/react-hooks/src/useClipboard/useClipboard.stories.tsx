import React from 'react';
import { Button, Container, Text } from '@mountain-ui/doc-tools';
import { Meta, StoryObj } from '@storybook/react';

import useClipboard from './useClipboard';

const meta = {
  title: 'Hooks/useClipboard',
  component: Demo
} satisfies Meta<typeof Demo>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Main: Story = {};

function Demo() {
  const { copy, isCopied, error } = useClipboard();

  return (
    <Container className='flex flex-col gap-2'>
      <Text>Copy the snippet, then paste it anywhere.</Text>
      <div className='flex gap-2 items-center'>
        <Button onClick={() => copy('pnpm add @mountain-ui/react-hooks')}>
          {isCopied ? 'Copied' : 'Copy install command'}
        </Button>
        {error && <Text>Copy failed: {error.message}</Text>}
      </div>
    </Container>
  );
}

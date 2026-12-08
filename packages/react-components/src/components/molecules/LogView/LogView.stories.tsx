import React, { useEffect, useState } from 'react';
import { Meta, StoryObj } from '@storybook/react';

import { MntLogView } from './LogView';

const meta = {
  title: 'Molecules/MntLogView',
  component: MntLogView,
  tags: ['autodocs']
} satisfies Meta<typeof MntLogView>;

export default meta;
type Story = StoryObj<typeof meta>;

const LINE_INTERVAL_MS = 300;

const makeLines = (count: number) =>
  Array.from(
    { length: count },
    (_, index) => `[${String(index + 1).padStart(4, '0')}] step ${index + 1} finished`
  ).join('\n');

export const Main: Story = {
  args: {
    'aria-label': 'Build log',
    text: makeLines(200)
  }
};

export const Streaming: Story = {
  args: {
    'aria-label': 'Build log',
    text: ''
  },
  render: args => {
    const [lineCount, setLineCount] = useState(20);

    // Appends a line on a timer to show the view following a growing text.
    useEffect(() => {
      const interval = setInterval(() => setLineCount(count => count + 1), LINE_INTERVAL_MS);

      return () => clearInterval(interval);
    }, []);

    return <MntLogView {...args} text={makeLines(lineCount)} />;
  }
};

export const Wrapped: Story = {
  args: {
    'aria-label': 'Build log',
    wrap: true,
    text: `A long line that wraps instead of scrolling sideways. ${'lorem ipsum '.repeat(40)}\n${makeLines(50)}`
  }
};

export const Truncated: Story = {
  args: {
    'aria-label': 'Build log',
    truncatedNotice: 'Showing the last 50 lines.',
    text: makeLines(50)
  }
};

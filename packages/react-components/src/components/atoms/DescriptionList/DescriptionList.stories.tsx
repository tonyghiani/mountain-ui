import React from 'react';
import { Meta, StoryObj } from '@storybook/react';

import { MntTag } from '../Tag';

import { MntDescriptionList } from './DescriptionList';

const meta = {
  title: 'Atoms/MntDescriptionList',
  component: MntDescriptionList,
  tags: ['autodocs']
} satisfies Meta<typeof MntDescriptionList>;

export default meta;
type Story = StoryObj<typeof meta>;

const items = [
  { term: 'Name', description: 'Monte Rosa' },
  { term: 'Elevation', description: '4,634 m' },
  { term: 'Range', description: 'Pennine Alps' },
  {
    term: 'Status',
    description: (
      <MntTag size='xs' status='success'>
        Open
      </MntTag>
    )
  }
];

export const Main: Story = {
  args: {
    items,
    layout: 'stacked'
  }
};

export const Columns: Story = {
  args: {
    items,
    layout: 'columns'
  }
};

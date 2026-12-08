import React from 'react';
import { Meta, StoryObj } from '@storybook/react';

import { MntTag } from '../Tag';

import { MntTable, MntTableColumn } from './Table';

interface Peak {
  id: string;
  name: string;
  range: string;
  elevation: number;
  isOpen: boolean;
}

const peaks: Peak[] = [
  { id: 'monte-rosa', name: 'Monte Rosa', range: 'Pennine Alps', elevation: 4634, isOpen: true },
  {
    id: 'gran-paradiso',
    name: 'Gran Paradiso',
    range: 'Graian Alps',
    elevation: 4061,
    isOpen: true
  },
  { id: 'monviso', name: 'Monviso', range: 'Cottian Alps', elevation: 3841, isOpen: false }
];

const columns: MntTableColumn<Peak>[] = [
  { id: 'name', header: 'Name', cell: peak => peak.name },
  { id: 'range', header: 'Range', cell: peak => peak.range },
  {
    id: 'status',
    header: 'Status',
    width: '8rem',
    cell: peak => (
      <MntTag size='xs' status={peak.isOpen ? 'success' : 'danger'}>
        {peak.isOpen ? 'Open' : 'Closed'}
      </MntTag>
    )
  },
  {
    id: 'elevation',
    header: 'Elevation',
    align: 'end',
    cell: peak => `${peak.elevation.toLocaleString('en')} m`
  }
];

const getRowId = (peak: Peak) => peak.id;

const meta = {
  title: 'Atoms/MntTable',
  component: MntTable<Peak>,
  tags: ['autodocs']
} satisfies Meta<typeof MntTable<Peak>>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Main: Story = {
  args: {
    caption: 'Alpine peaks',
    columns,
    rows: peaks,
    getRowId
  }
};

export const VisibleCaption: Story = {
  args: {
    ...Main.args,
    showCaption: true
  }
};

export const ClickableRows: Story = {
  args: {
    ...Main.args,
    onRowClick: peak => alert(peak.name)
  }
};

export const Loading: Story = {
  args: {
    ...Main.args,
    rows: [],
    isLoading: true
  }
};

export const LoadingMore: Story = {
  args: {
    ...Main.args,
    isLoading: true
  }
};

export const Empty: Story = {
  args: {
    ...Main.args,
    rows: [],
    emptyState: 'No peaks match the filters.'
  }
};

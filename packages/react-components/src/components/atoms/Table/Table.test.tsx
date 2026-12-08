import React from 'react';
import { cleanup, fireEvent, render, screen } from '@testing-library/react';

import { MntTable, MntTableColumn } from './Table';

interface Peak {
  id: string;
  name: string;
}

const COLUMNS: MntTableColumn<Peak>[] = [{ id: 'name', header: 'Name', cell: peak => peak.name }];
const PEAKS: Peak[] = [
  { id: 'monte-rosa', name: 'Monte Rosa' },
  { id: 'monviso', name: 'Monviso' }
];
const getRowId = (peak: Peak) => peak.id;

describe('MntTable', () => {
  afterEach(cleanup);

  it('keeps showing the rows while loading more, with the table marked busy', () => {
    render(
      <MntTable caption='Peaks' columns={COLUMNS} rows={PEAKS} getRowId={getRowId} isLoading />
    );

    expect(screen.getByRole('table').getAttribute('aria-busy')).toBe('true');
    expect(screen.getAllByRole('row')).toHaveLength(3);
    expect(screen.queryByRole('status')).toBeNull();
  });

  it('shows the spinner row while loading without rows', () => {
    render(
      <MntTable
        caption='Peaks'
        columns={COLUMNS}
        rows={[]}
        getRowId={getRowId}
        isLoading
        emptyState='No peaks'
      />
    );

    expect(screen.getByRole('status').getAttribute('aria-label')).toBe('Loading');
    expect(screen.queryByText('No peaks')).toBeNull();
  });

  it('activates a row on Enter, but not on Enter from a control inside it', () => {
    const onRowClick = vi.fn();
    const withButton: MntTableColumn<Peak>[] = [
      ...COLUMNS,
      { id: 'action', header: 'Action', cell: peak => <button>Open {peak.name}</button> }
    ];
    render(
      <MntTable
        caption='Peaks'
        columns={withButton}
        rows={PEAKS}
        getRowId={getRowId}
        onRowClick={onRowClick}
      />
    );

    fireEvent.keyDown(screen.getByText('Monviso').closest('tr')!, { key: 'Enter' });
    fireEvent.keyDown(screen.getByRole('button', { name: 'Open Monte Rosa' }), { key: 'Enter' });

    expect(onRowClick).toHaveBeenCalledTimes(1);
    expect(onRowClick).toHaveBeenCalledWith(PEAKS[1]);
  });
});

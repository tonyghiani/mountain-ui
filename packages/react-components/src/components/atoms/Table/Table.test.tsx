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

  it('shows the spinner row while loading without rows, then the empty state', () => {
    const props = {
      caption: 'Peaks',
      columns: COLUMNS,
      rows: [] as Peak[],
      getRowId,
      emptyState: 'No peaks'
    };
    const { rerender } = render(<MntTable {...props} isLoading />);

    expect(screen.getByRole('status').textContent).toBe('Loading');
    expect(screen.queryByText('No peaks')).toBeNull();

    rerender(<MntTable {...props} isLoading={false} />);

    expect(screen.queryByRole('status')).toBeNull();
    expect(screen.getByText('No peaks').tagName).toBe('TD');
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

  it('leaves a click on a control inside a clickable row to that control', () => {
    const onRowClick = vi.fn();
    const onOpen = vi.fn();
    const withButton: MntTableColumn<Peak>[] = [
      ...COLUMNS,
      {
        id: 'action',
        header: 'Action',
        cell: peak => (
          <>
            <button onClick={onOpen}>
              <span>Open {peak.name}</span>
            </button>
            <span role='switch' aria-checked='false' tabIndex={0}>
              Watch {peak.name}
            </span>
            <dialog open>Confirm {peak.name}</dialog>
          </>
        )
      }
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

    fireEvent.click(screen.getByText('Open Monviso'));
    fireEvent.click(screen.getByText('Watch Monviso'));
    fireEvent.click(screen.getByText('Confirm Monviso'));

    expect(onOpen).toHaveBeenCalledTimes(1);
    expect(onRowClick).not.toHaveBeenCalled();

    fireEvent.click(screen.getByText('Monviso'));

    expect(onRowClick).toHaveBeenCalledWith(PEAKS[1]);
  });
});

import React from 'react';

export const TABLE_ALIGNS = {
  start: 'text-start',
  end: 'text-end'
} as const;

export type MntTableAlign = keyof typeof TABLE_ALIGNS;

const ROW_CONTROLS_SELECTOR = [
  'a[href], button, input, select, textarea, label, summary, dialog',
  '[role="button"], [role="link"], [role="checkbox"], [role="switch"], [role="radio"]',
  '[role="combobox"], [role="option"], [role="slider"], [role="tab"]',
  '[role="menuitem"], [role="menuitemcheckbox"], [role="menuitemradio"]'
].join(', ');

export interface MntTableColumn<Row> {
  /**
   * Unique column identifier, used as the React key
   */
  id: string;
  /**
   * Content of the header cell
   */
  header: React.ReactNode;
  /**
   * Renders the cell content for a row
   */
  cell: (row: Row) => React.ReactNode;
  /**
   * Horizontal alignment of the header and cells
   */
  align?: MntTableAlign;
  /**
   * Any CSS width for the column, such as "8rem" or "20%"
   */
  width?: string;
}

export interface MntTableProps<Row> extends Omit<React.ComponentPropsWithRef<'table'>, 'children'> {
  /**
   * Describes the table for assistive technologies
   */
  caption: React.ReactNode;
  /**
   * Shows the caption above the table instead of hiding it visually
   */
  showCaption?: boolean;
  columns: MntTableColumn<Row>[];
  rows: Row[];
  /**
   * Returns a stable, unique key for a row
   */
  getRowId: (row: Row) => string;
  /**
   * Marks the table as busy. Without rows, a spinner row replaces the body.
   */
  isLoading?: boolean;
  /**
   * Accessible label of the spinner row
   */
  loadingLabel?: string;
  /**
   * Shown in place of the rows when the table is not loading and has no rows
   */
  emptyState?: React.ReactNode;
  /**
   * Makes each row focusable and activates it on click or Enter.
   * Clicks on a button, link or form control inside the row belong to that control.
   */
  onRowClick?: (row: Row) => void;
}

/**
 * Table component to display rows of data in semantic table markup.
 */
export function MntTable<Row>({
  caption,
  showCaption = false,
  columns,
  rows,
  getRowId,
  isLoading = false,
  loadingLabel = 'Loading',
  emptyState,
  onRowClick,
  className,
  ...props
}: MntTableProps<Row>) {
  const tableClasses = ['mnt-table', className].filter(Boolean).join(' ');

  const renderBody = () => {
    // Rows already on screen stay visible while more load; aria-busy on the table covers it.
    if (rows.length > 0) {
      return rows.map(row => (
        <TableRow key={getRowId(row)} row={row} columns={columns} onRowClick={onRowClick} />
      ));
    }

    const message = isLoading ? (
      <span role='status'>
        <span className='mnt-table-spinner' aria-hidden='true' />
        <span className='mnt-visually-hidden'>{loadingLabel}</span>
      </span>
    ) : (
      emptyState
    );

    if (!message) {
      return null;
    }

    return (
      <tr>
        <td className='mnt-table-message' colSpan={columns.length}>
          {message}
        </td>
      </tr>
    );
  };

  return (
    <table className={tableClasses} aria-busy={isLoading} {...props}>
      <caption className={showCaption ? 'mnt-table-caption' : 'mnt-visually-hidden'}>
        {caption}
      </caption>
      <thead>
        <tr>
          {columns.map(column => (
            <th
              key={column.id}
              scope='col'
              className={getAlignClass(column.align)}
              style={column.width ? { width: column.width } : undefined}
            >
              {column.header}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>{renderBody()}</tbody>
    </table>
  );
}

interface TableRowProps<Row> {
  row: Row;
  columns: MntTableColumn<Row>[];
  onRowClick?: (row: Row) => void;
}

function TableRow<Row>({ row, columns, onRowClick }: TableRowProps<Row>) {
  const cells = columns.map(column => (
    <td key={column.id} className={getAlignClass(column.align)}>
      {column.cell(row)}
    </td>
  ));

  if (!onRowClick) {
    return <tr>{cells}</tr>;
  }

  const handleKeyDown = (event: React.KeyboardEvent<HTMLTableRowElement>) => {
    // Enter on a control inside the row belongs to that control.
    if (event.key === 'Enter' && event.target === event.currentTarget) {
      onRowClick(row);
    }
  };

  const handleClick = (event: React.MouseEvent<HTMLTableRowElement>) => {
    const control =
      event.target instanceof Element ? event.target.closest(ROW_CONTROLS_SELECTOR) : null;

    // A control around the whole table is not one of the row's controls. Testing for that, rather
    // than for a control inside the row, also covers controls the row renders in a portal.
    if (!control || control.contains(event.currentTarget)) {
      onRowClick(row);
    }
  };

  return (
    <tr
      className='mnt-table-row-interactive'
      tabIndex={0}
      onClick={handleClick}
      onKeyDown={handleKeyDown}
    >
      {cells}
    </tr>
  );
}

const getAlignClass = (align: MntTableAlign = 'start') => TABLE_ALIGNS[align];

MntTable.displayName = 'MntTable';

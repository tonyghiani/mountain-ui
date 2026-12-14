import { MntTable } from '@mountain-ui/react-components';
import type { MntTableColumn } from '@mountain-ui/react-components';

import type { IApiProperty } from '../lib/api_reference';

interface IApiPropertyTableProps {
  caption: string;
  properties: IApiProperty[];
}

/** Renders generated props or nested options in an accessible Mountain UI table. */
export function ApiPropertyTable({ caption, properties }: IApiPropertyTableProps) {
  const columns: MntTableColumn<IApiProperty>[] = [
    { id: 'name', header: 'Name', cell: property => <code>{property.name}</code> },
    { id: 'type', header: 'Type', cell: property => <code>{property.type}</code> },
    {
      id: 'required',
      header: 'Required',
      cell: property => (property.required ? 'Yes' : 'No')
    },
    {
      id: 'default',
      header: 'Default',
      cell: property => property.defaultValue ?? '—'
    },
    {
      id: 'description',
      header: 'Description',
      cell: property => property.description || '—'
    }
  ];

  return (
    <div className='docs-api-table' data-testid='api-property-table'>
      <MntTable
        caption={caption}
        columns={columns}
        rows={properties}
        getRowId={property => property.name}
      />
    </div>
  );
}

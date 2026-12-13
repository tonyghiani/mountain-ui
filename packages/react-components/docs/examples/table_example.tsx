'use client';

import { MntTable } from '@mountain-ui/react-components';

export function TableExample() {
  const columns = [
    { id: 'name', header: 'Name', cell: (row: any) => row.name, align: 'start' as const },
    { id: 'role', header: 'Role', cell: (row: any) => row.role, align: 'start' as const },
    { id: 'status', header: 'Status', cell: (row: any) => row.status, align: 'start' as const }
  ];

  const rows = [
    { id: '1', name: 'Alice Johnson', role: 'Designer', status: 'Active' },
    { id: '2', name: 'Bob Smith', role: 'Developer', status: 'Active' },
    { id: '3', name: 'Carol White', role: 'Manager', status: 'Away' }
  ];

  return (
    <div data-testid='table-example'>
      <MntTable caption='Team members' columns={columns} rows={rows} getRowId={row => row.id} />
    </div>
  );
}

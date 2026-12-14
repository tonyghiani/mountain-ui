'use client';

import { MntList, MntListItem } from '@mountain-ui/react-components';

export function ListExample() {
  const items = ['First item', 'Second item', 'Third item'];

  return (
    <div data-testid='list-example'>
      <MntList>
        {items.map((item, index) => (
          <MntListItem key={index}>{item}</MntListItem>
        ))}
      </MntList>
    </div>
  );
}

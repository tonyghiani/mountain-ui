'use client';

import { MntDescriptionList } from '@mountain-ui/react-components';

export function DescriptionListExample() {
  return (
    <div data-testid='description-list-example'>
      <MntDescriptionList
        items={[
          { term: 'HTML', description: 'Hypertext Markup Language' },
          { term: 'CSS', description: 'Cascading Style Sheets' },
          { term: 'JS', description: 'JavaScript' }
        ]}
      />
    </div>
  );
}

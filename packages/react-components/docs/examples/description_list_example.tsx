'use client';

import { MntDescriptionList } from '@mountain-ui/react-components';

export function DescriptionListExample() {
  return (
    <div data-testid='description-list-example'>
      <MntDescriptionList>
        <dt>HTML</dt>
        <dd>Hypertext Markup Language</dd>
        <dt>CSS</dt>
        <dd>Cascading Style Sheets</dd>
        <dt>JS</dt>
        <dd>JavaScript</dd>
      </MntDescriptionList>
    </div>
  );
}

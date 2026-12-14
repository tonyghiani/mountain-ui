'use client';

import { toLowerCaseFirst } from '@mountain-ui/utils';

export function ToLowerCaseFirstExample() {
  return (
    <div data-testid='to-lower-case-first-example'>
      <ul>
        <li>"Hello" &rarr; "{toLowerCaseFirst('Hello')}"</li>
        <li>"hello" &rarr; "{toLowerCaseFirst('hello')}"</li>
        <li>"API Response" &rarr; "{toLowerCaseFirst('API Response')}"</li>
      </ul>
    </div>
  );
}

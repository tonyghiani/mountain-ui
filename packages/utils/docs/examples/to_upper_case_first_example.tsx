'use client';

import { toUpperCaseFirst } from '@mountain-ui/utils';

export function ToUpperCaseFirstExample() {
  return (
    <div data-testid='to-upper-case-first-example'>
      <ul>
        <li>"hello" &rarr; "{toUpperCaseFirst('hello')}"</li>
        <li>"Hello" &rarr; "{toUpperCaseFirst('Hello')}"</li>
        <li>"api response" &rarr; "{toUpperCaseFirst('api response')}"</li>
      </ul>
    </div>
  );
}

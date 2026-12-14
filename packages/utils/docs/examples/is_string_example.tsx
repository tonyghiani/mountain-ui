'use client';

import { isString } from '@mountain-ui/utils';

export function IsStringExample() {
  return (
    <div data-testid='is-string-example'>
      <ul>
        <li>
          {'hello'} is string: {String(isString('hello'))}
        </li>
        <li>
          {42} is string: {String(isString(42))}
        </li>
        <li>
          {true} is string: {String(isString(true))}
        </li>
      </ul>
    </div>
  );
}

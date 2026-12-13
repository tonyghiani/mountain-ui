'use client';

import { isFunction } from '@mountain-ui/utils';

export function IsFunctionExample() {
  return (
    <div data-testid='is-function-example'>
      <ul>
        <li>
          {() => {}} is function: {String(isFunction(() => {}))}
        </li>
        <li>
          {'not a function'} is function: {String(isFunction('not a function'))}
        </li>
        <li>
          {42} is function: {String(isFunction(42))}
        </li>
      </ul>
    </div>
  );
}

'use client';

import { isBareObject } from '@mountain-ui/utils';

export function IsBareObjectExample() {
  return (
    <div data-testid='is-bare-object-example'>
      <ul>
        <li>
          {{}} is bare object: {String(isBareObject({}))}
        </li>
        <li>
          {[]} is bare object: {String(isBareObject([]))}
        </li>
        <li>
          {null} is bare object: {String(isBareObject(null))}
        </li>
        <li>
          {'string'} is bare object: {String(isBareObject('string'))}
        </li>
      </ul>
    </div>
  );
}

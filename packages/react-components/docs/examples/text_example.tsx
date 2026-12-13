'use client';

import { MntText } from '@mountain-ui/react-components';

export function TextExample() {
  return (
    <div data-testid='text-example'>
      <MntText variant='primary'>Primary text</MntText>
      <MntText variant='secondary'>Secondary text</MntText>
      <MntText variant='caption'>Caption text</MntText>
    </div>
  );
}

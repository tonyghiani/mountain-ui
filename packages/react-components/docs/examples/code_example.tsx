'use client';

import { MntCode } from '@mountain-ui/react-components';

export function CodeExample() {
  return (
    <div data-testid='code-example'>
      <p>
        Use <MntCode>const x = 42;</MntCode> for inline code snippets within text.
      </p>
      <p>
        Combine <MntCode>MntButton</MntCode> with <MntCode>useBoolean</MntCode> for interactive
        states.
      </p>
    </div>
  );
}

'use client';

import { MntCodeBlock } from '@mountain-ui/react-components';

export function CodeBlockExample() {
  return (
    <div data-testid='code-block-example'>
      <MntCodeBlock syntax='tsx'>
        {`function greet(name: string) {
  return \`Hello, \${name}!\`;
}`}
      </MntCodeBlock>
    </div>
  );
}

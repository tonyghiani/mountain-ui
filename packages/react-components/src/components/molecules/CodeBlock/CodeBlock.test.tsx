import React from 'react';
import { cleanup, render } from '@testing-library/react';

import { MntCodeBlock } from './CodeBlock';

describe('MntCodeBlock', () => {
  afterEach(cleanup);

  it('preserves exact source whitespace when requested', () => {
    const source = 'const answer = 42;\n\n';
    const { container } = render(
      <MntCodeBlock syntax='tsx' preserveWhitespace>
        {source}
      </MntCodeBlock>
    );

    expect(container.querySelector('code')?.textContent).toBe(source);
  });
});

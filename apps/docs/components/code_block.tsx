'use client';

import { MntCodeBlock } from '@mountain-ui/react-components';
import type { MntCodeBlockProps } from '@mountain-ui/react-components';

interface ICodeBlockProps {
  children: string;
  syntax: MntCodeBlockProps['syntax'];
  ariaLabel?: string;
}

/** Keeps Prism's stateful renderer inside a client boundary while code remains in the static HTML. */
export function CodeBlock({ children, syntax, ariaLabel }: ICodeBlockProps) {
  return (
    <MntCodeBlock data-testid='docs-code-block' syntax={syntax} aria-label={ariaLabel}>
      {children}
    </MntCodeBlock>
  );
}

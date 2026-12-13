'use client';

import { MntCodeBlock } from '@mountain-ui/react-components';
import type { MntCodeBlockProps } from '@mountain-ui/react-components';

interface ICodeBlockProps {
  children: string;
  syntax: MntCodeBlockProps['syntax'];
  ariaLabel?: string;
  preserveWhitespace?: boolean;
}

/** Keeps Prism's stateful renderer inside a client boundary while code remains in the static HTML. */
export function CodeBlock({ children, syntax, ariaLabel, preserveWhitespace }: ICodeBlockProps) {
  return (
    <MntCodeBlock
      data-testid='docs-code-block'
      syntax={syntax}
      aria-label={ariaLabel}
      preserveWhitespace={preserveWhitespace}
    >
      {children}
    </MntCodeBlock>
  );
}

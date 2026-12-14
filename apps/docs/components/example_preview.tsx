'use client';

import { MntAlert, MntButton, MntHeading, MntParagraph } from '@mountain-ui/react-components';
import { useClipboard } from '@mountain-ui/react-hooks';
import type { ComponentType } from 'react';

import { CodeBlock } from './code_block';

interface IExamplePreviewProps {
  slug: string;
  title: string;
  description: string;
  source: string;
  component: ComponentType;
}

/** Runs a shared example and displays the exact source consumed by Storybook and the docs. */
export function ExamplePreview({
  slug,
  title,
  description,
  source,
  component: ExampleComponent
}: IExamplePreviewProps) {
  const { copy, isCopied, error } = useClipboard();

  return (
    <section id={`example-${slug}`} className='docs-example' data-testid='example-preview'>
      <div className='docs-example-heading'>
        <div>
          <MntHeading variant='h2'>{title}</MntHeading>
          <MntParagraph>{description}</MntParagraph>
        </div>
        <MntButton size='s' variant='outline' onClick={() => void copy(source)}>
          {isCopied ? 'Copied' : 'Copy source'}
        </MntButton>
      </div>
      <div className='docs-example-stage'>
        <ExampleComponent />
      </div>
      {error !== null && (
        <MntAlert color='danger' title='Copy failed'>
          {error.message}
        </MntAlert>
      )}
      <CodeBlock syntax='tsx' ariaLabel={`${title} source`} preserveWhitespace>
        {source}
      </CodeBlock>
    </section>
  );
}

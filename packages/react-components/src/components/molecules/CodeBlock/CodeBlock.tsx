import React from 'react';
import mnt from 'react-mnt';
import { isString } from '@mountain-ui/utils';
import { Highlight, Language, themes } from 'prism-react-renderer';

import { MntCode } from './../../atoms/Code';

export interface CodeBlockProps {
  /**
   * Syntax to use when highlighing the code block
   */
  syntax: Language;
  /**
   * Keeps leading and trailing whitespace in string children instead of trimming it.
   * Useful when the block displays an exact source file.
   */
  preserveWhitespace?: boolean;
}

type RenderProps = Parameters<React.ComponentProps<typeof Highlight>['children']>[0];
type Token = RenderProps['tokens'][0];
type CodeBlockLineProps = Pick<RenderProps, 'getTokenProps' | 'getLineProps'> & { line: Token };

// Night Owl's comment and deleted colours fall short of 4.5:1 on the block's background.
// Later entries override earlier ones, so the italics stay.
const THEME = {
  ...themes.nightOwl,
  styles: [
    ...themes.nightOwl.styles,
    { types: ['comment'], style: { color: 'rgb(139, 163, 163)' } },
    { types: ['deleted'], style: { color: 'rgb(255, 135, 132)' } }
  ]
};

const CodeBlockContainer = mnt('div')`
  mnt-codeblock
`;

const CodeBlockLine = ({ line, getTokenProps, getLineProps }: CodeBlockLineProps) => {
  return (
    <p {...getLineProps({ line })}>
      {line.map((token, key) => (
        <span key={key} {...getTokenProps({ token })} />
      ))}
    </p>
  );
};

export type MntCodeBlockProps = React.ComponentPropsWithRef<typeof CodeBlockContainer> &
  CodeBlockProps;

/**
 * CodeBlock component for rendering and styling a block of code.
 * Enhances code presentation, readability, and formatting within a UI, ideal for showcasing programming snippets or examples.
 * `aria-label` or `aria-labelledby` name the scrollable code region, which defaults to "<syntax> code".
 * Give each block its own name when a page shows several.
 * It stays dark in both themes, because its syntax colours are made for a dark background.
 */
export const MntCodeBlock = ({
  children,
  syntax = 'jsx',
  preserveWhitespace = false,
  'aria-label': ariaLabel,
  'aria-labelledby': ariaLabelledBy,
  ...props
}: MntCodeBlockProps) => {
  const code = (isString(children) && !preserveWhitespace ? children.trim() : children) as string;

  return (
    <Highlight theme={THEME} code={code} language={syntax as Language}>
      {({ tokens, getLineProps, getTokenProps }: RenderProps) => {
        return (
          <CodeBlockContainer {...props} data-theme='dark'>
            <span className='mnt-codeblock-syntax'>{syntax}</span>
            <pre
              className='mnt-codeblock-pre'
              role='region'
              tabIndex={0}
              aria-label={ariaLabel ?? `${syntax} code`}
              aria-labelledby={ariaLabelledBy}
            >
              <MntCode>
                {tokens.map((line, i) => (
                  <CodeBlockLine
                    key={i}
                    line={line}
                    getTokenProps={getTokenProps}
                    getLineProps={getLineProps}
                  />
                ))}
              </MntCode>
            </pre>
          </CodeBlockContainer>
        );
      }}
    </Highlight>
  );
};

MntCodeBlock.displayName = 'MntCodeBlock';

import { MntHeading, MntParagraph } from '@mountain-ui/react-components';
import type { MDXComponents } from 'mdx/types';

import { CodeBlock } from './components/code_block';

/** Maps MDX elements to Mountain UI typography and code primitives. */
export function useMDXComponents(components: MDXComponents): MDXComponents {
  return {
    h1: props => <MntHeading {...props} variant='h1' />,
    h2: props => <MntHeading {...props} variant='h2' />,
    h3: props => <MntHeading {...props} variant='h3' />,
    p: props => <MntParagraph {...props} />,
    pre: props => <CodeBlock syntax='tsx'>{props.children}</CodeBlock>,
    ...components
  };
}

import { MntContainer } from '@mountain-ui/react-components';
import type { Metadata } from 'next';

import { DocsPageHeader } from '../../components/docs_page_header';

/** Describes the executable example catalog. */
export const metadata: Metadata = {
  title: 'Examples',
  description: 'Executable Mountain UI examples shared with Storybook.'
};

/** Renders the executable example catalog. Next.js requires this default route export. */
export default function ExamplesPage() {
  return (
    <MntContainer size='wide' className='docs-page' data-testid='examples-page'>
      <DocsPageHeader
        eyebrow='Observation points'
        title='Examples'
        description='Run curated examples, inspect their exact source, and reuse the same public APIs in your own application.'
      />
    </MntContainer>
  );
}

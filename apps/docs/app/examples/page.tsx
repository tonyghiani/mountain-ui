import { MntContainer, MntHeading } from '@mountain-ui/react-components';
import type { Metadata } from 'next';
import Link from 'next/link';

import { DocsPageHeader } from '../../components/docs_page_header';
import { DOCUMENTATION_ENTRIES } from '../../content/registry';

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
      <div className='docs-api-index'>
        {DOCUMENTATION_ENTRIES.flatMap(entry =>
          (entry.examples ?? []).map(example => (
            <Link
              key={`${entry.route}/${example.slug}`}
              href={`/reference/${entry.route}#example-${example.slug}`}
              className='docs-api-index-link'
            >
              <MntHeading variant='h2'>{example.title}</MntHeading>
              <p>{example.description}</p>
            </Link>
          ))
        )}
      </div>
    </MntContainer>
  );
}

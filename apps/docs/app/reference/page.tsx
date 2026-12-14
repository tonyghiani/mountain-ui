import { MntContainer, MntHeading, MntParagraph } from '@mountain-ui/react-components';
import type { Metadata } from 'next';
import Link from 'next/link';

import { DocsPageHeader } from '../../components/docs_page_header';
import { PACKAGE_SUMMARIES } from '../../content/navigation';

/** Describes the public API reference index. */
export const metadata: Metadata = {
  title: 'Reference',
  description: 'API references for every public Mountain UI package.'
};

/** Renders the API package index. Next.js requires this default route export. */
export default function ReferencePage() {
  return (
    <MntContainer size='wide' className='docs-page' data-testid='reference-page'>
      <DocsPageHeader
        eyebrow='The map'
        title='Reference'
        description='Look up signatures, props, behavior, and related examples for each public Mountain UI export.'
      />
      <div className='docs-package-grid'>
        {PACKAGE_SUMMARIES.map(item => (
          <Link key={item.slug} href={`/reference/${item.slug}`} className='docs-package-card'>
            <span className='docs-package-elevation'>{item.count}</span>
            <MntHeading variant='h2'>{item.name}</MntHeading>
            <MntParagraph>{item.description}</MntParagraph>
          </Link>
        ))}
      </div>
    </MntContainer>
  );
}

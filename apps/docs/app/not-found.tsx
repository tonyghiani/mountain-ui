import { MntContainer, MntParagraph } from '@mountain-ui/react-components';
import Link from 'next/link';

import { DocsPageHeader } from '../components/docs_page_header';

/** Renders the exported 404 page. Next.js requires this default route export. */
export default function NotFound() {
  return (
    <MntContainer size='article' className='docs-page' data-testid='not-found-page'>
      <DocsPageHeader
        eyebrow='404 · Off the trail'
        title='This path does not exist'
        description='The page may have moved, or the route may never have been part of this mountain range.'
      />
      <MntParagraph>
        <Link href='/reference' className='docs-inline-link'>
          Return to the reference map →
        </Link>
      </MntParagraph>
    </MntContainer>
  );
}

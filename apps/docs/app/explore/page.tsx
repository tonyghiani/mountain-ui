import { MntContainer } from '@mountain-ui/react-components';
import type { Metadata } from 'next';

import { DocsPageHeader } from '../../components/docs_page_header';

/** Describes the package relationship explorer. */
export const metadata: Metadata = {
  title: 'Explore the range',
  description: 'Explore relationships between Mountain UI packages, APIs, and examples.'
};

/** Renders the package explorer. Next.js requires this default route export. */
export default function ExplorePage() {
  return (
    <MntContainer size='wide' className='docs-page' data-testid='explore-page'>
      <DocsPageHeader
        eyebrow='Topographic view'
        title='Explore the range'
        description='Move between packages and their relationships through an interactive canvas, with every destination available as an ordinary link.'
      />
    </MntContainer>
  );
}

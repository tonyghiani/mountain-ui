import { MntContainer } from '@mountain-ui/react-components';
import type { Metadata } from 'next';

import { DocsPageHeader } from '../../components/docs_page_header';

/** Describes the practical adoption guides. */
export const metadata: Metadata = {
  title: 'Use cases',
  description: 'Practical Mountain UI adoption scenarios across package boundaries.'
};

/** Renders practical adoption guides. Next.js requires this default route export. */
export default function UseCasesPage() {
  return (
    <MntContainer size='wide' className='docs-page' data-testid='use-cases-page'>
      <DocsPageHeader
        eyebrow='Adoption trails'
        title='Use cases'
        description='Follow practical interface scenarios from the first primitive to a complete, accessible composition.'
      />
    </MntContainer>
  );
}

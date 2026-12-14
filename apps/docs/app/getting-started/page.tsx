import { MntContainer, MntHeading, MntParagraph } from '@mountain-ui/react-components';
import type { Metadata } from 'next';

import { CodeBlock } from '../../components/code_block';
import { DocsPageHeader } from '../../components/docs_page_header';

/** Describes the Mountain UI installation guide. */
export const metadata: Metadata = {
  title: 'Getting started',
  description: 'Install Mountain UI and connect its Tailwind CSS theme to a React application.'
};

const INSTALLATION = `pnpm add @mountain-ui/react-components @mountain-ui/react-hooks @mountain-ui/utils @mountain-ui/icons`;
const STYLES = `@import 'tailwindcss';
@import '@mountain-ui/react-components/styles.css';`;
const USAGE = `import { MntButton } from '@mountain-ui/react-components';
import { useBoolean } from '@mountain-ui/react-hooks';

export function SaveAction() {
  const [isSaved, { on }] = useBoolean();

  return (
    <MntButton variant='solid' onClick={on}>
      {isSaved ? 'Saved' : 'Save changes'}
    </MntButton>
  );
}`;

/** Renders the installation guide. Next.js requires this default route export. */
export default function GettingStartedPage() {
  return (
    <MntContainer size='article' className='docs-page' data-testid='getting-started-page'>
      <DocsPageHeader
        eyebrow='Base camp'
        title='Getting started'
        description='Set up the packages and stylesheet, then compose your first interface with the same public APIs used by this website.'
      />
      <section className='docs-prose-section'>
        <MntHeading variant='h2'>Install the packages</MntHeading>
        <MntParagraph>
          Mountain UI supports React 19 and Tailwind CSS 4. Install only the packages your
          application needs.
        </MntParagraph>
        <CodeBlock syntax='bash'>{INSTALLATION}</CodeBlock>
      </section>
      <section className='docs-prose-section'>
        <MntHeading variant='h2'>Connect the styles</MntHeading>
        <MntParagraph>
          Import the Mountain UI stylesheet immediately after Tailwind. The stylesheet supplies
          component classes, semantic colors, typography, and light and dark themes.
        </MntParagraph>
        <CodeBlock syntax='css'>{STYLES}</CodeBlock>
      </section>
      <section className='docs-prose-section'>
        <MntHeading variant='h2'>Build the first trail</MntHeading>
        <MntParagraph>
          Components and hooks are independent packages designed to compose without wrappers.
        </MntParagraph>
        <CodeBlock syntax='tsx'>{USAGE}</CodeBlock>
      </section>
    </MntContainer>
  );
}

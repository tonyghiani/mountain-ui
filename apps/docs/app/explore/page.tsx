import { MntContainer, MntHeading, MntParagraph } from '@mountain-ui/react-components';
import type { Metadata } from 'next';
import Link from 'next/link';

import { HookTrail } from '../../components/canvas/hook_trail';
import { PackageExplorer } from '../../components/canvas/package_explorer';
import { DocsPageHeader } from '../../components/docs_page_header';
import { PACKAGE_SUMMARIES } from '../../content/navigation';

/** Describes the package relationship explorer. */
export const metadata: Metadata = {
  title: 'Explore the range',
  description: 'Explore relationships between Mountain UI packages, APIs, and examples.'
};

/** Renders the package explorer with canvas visuals and HTML-equivalent links. */
export default function ExplorePage() {
  return (
    <MntContainer size='wide' className='docs-page' data-testid='explore-page'>
      <DocsPageHeader
        eyebrow='Topographic view'
        title='Explore the range'
        description='Move between packages and their relationships through an interactive canvas, with every destination available as an ordinary link.'
      />
      <div className='docs-canvas-wrapper' aria-hidden='true'>
        <PackageExplorer className='docs-canvas' />
      </div>
      <div className='docs-explorer-section'>
        <MntHeading variant='h2'>Package regions</MntHeading>
        <MntParagraph>
          Each region below corresponds to a contour on the canvas. Every destination is an ordinary
          link that works without JavaScript or canvas.
        </MntParagraph>
        <div className='docs-package-grid'>
          {PACKAGE_SUMMARIES.map(item => (
            <Link key={item.slug} href={`/reference/${item.slug}`} className='docs-package-card'>
              <span className='docs-package-elevation'>{item.count}</span>
              <MntHeading variant='h3'>{item.name}</MntHeading>
              <MntParagraph>{item.description}</MntParagraph>
              <span className='docs-trail-link'>Explore {item.name.toLowerCase()} →</span>
            </Link>
          ))}
        </div>
      </div>
      <div className='docs-canvas-wrapper' aria-hidden='true'>
        <HookTrail className='docs-canvas' eventCount={12} />
      </div>
      <div className='docs-explorer-section'>
        <MntHeading variant='h2'>Hook state trails</MntHeading>
        <MntParagraph>
          Interactive trails visualize hook state changes alongside semantic HTML controls. The
          canvas is decorative; every example control below it remains fully operable.
        </MntParagraph>
        <div className='docs-actions'>
          <Link href='/reference/hooks' className='docs-primary-action'>
            Browse hooks →
          </Link>
        </div>
      </div>
    </MntContainer>
  );
}

import { MntContainer, MntHeading, MntParagraph } from '@mountain-ui/react-components';
import Link from 'next/link';

import { TopographicRidge } from '../components/canvas/topographic_ridge';
import { PACKAGE_SUMMARIES } from '../content/navigation';

/** Renders the documentation landing page. Next.js requires this default route export. */
export default function HomePage() {
  return (
    <div data-testid='home-page'>
      <section className='docs-hero'>
        <div className='docs-contours' aria-hidden='true'>
          <span />
          <span />
          <span />
          <span />
        </div>
        <div className='docs-canvas-wrapper' aria-hidden='true'>
          <TopographicRidge className='docs-canvas' />
        </div>
        <MntContainer size='wide' className='docs-hero-content'>
          <p className='docs-eyebrow'>A field guide to better interfaces</p>
          <MntHeading variant='h1' className='docs-hero-title'>
            Find your path through Mountain UI.
          </MntHeading>
          <MntParagraph className='docs-lead'>
            Explore the components, hooks, utilities, and icons. Read the reference, run real
            examples, and understand which trail fits your interface.
          </MntParagraph>
          <div className='docs-actions'>
            <Link href='/getting-started' className='docs-primary-action'>
              Start the ascent
            </Link>
            <Link href='/reference' className='docs-secondary-action'>
              Browse the reference
            </Link>
          </div>
        </MntContainer>
      </section>

      <MntContainer size='wide' className='docs-home-section'>
        <p className='docs-eyebrow'>Four regions, one system</p>
        <MntHeading variant='h2'>Choose your terrain</MntHeading>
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
      </MntContainer>
    </div>
  );
}

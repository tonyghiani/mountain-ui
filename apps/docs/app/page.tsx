'use client';

import { MntContainer, MntHeading, MntParagraph, MntTag } from '@mountain-ui/react-components';
import Link from 'next/link';

import { PACKAGE_SUMMARIES } from '../content/navigation';

/** Renders the documentation landing page. Next.js requires this default route export. */
export default function HomePage() {
  return (
    <div data-testid='home-page' className='docs-home'>
      <section className='docs-hero'>
        <div className='docs-hero-content'>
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
            <Link href='/reference/components' className='docs-secondary-action'>
              Browse the reference
            </Link>
          </div>
        </div>
        <div className='docs-hero-decoration' aria-hidden='true' />
      </section>

      <MntContainer size='wide' className='docs-home-section'>
        <div className='docs-section-header'>
          <p className='docs-eyebrow'>Four regions, one system</p>
          <MntHeading variant='h2'>Choose your terrain</MntHeading>
          <MntParagraph className='docs-section-lead'>
            Each package serves a distinct purpose. Pick your starting point and follow the trails.
          </MntParagraph>
        </div>
        <div className='docs-package-grid'>
          {PACKAGE_SUMMARIES.map(item => (
            <Link key={item.slug} href={`/reference/${item.slug}`} className='docs-package-card'>
              <div className='docs-package-card-inner'>
                <span className='docs-package-elevation'>{item.count}</span>
                <MntHeading variant='h3'>{item.name}</MntHeading>
                <MntParagraph>{item.description}</MntParagraph>
                <span className='docs-trail-link'>Explore {item.name.toLowerCase()} →</span>
              </div>
            </Link>
          ))}
        </div>
      </MntContainer>

      <section className='docs-features'>
        <MntContainer size='wide'>
          <div className='docs-section-header'>
            <p className='docs-eyebrow'>What you can build</p>
            <MntHeading variant='h2'>Everything you need, nothing you don't</MntHeading>
          </div>
          <div className='docs-feature-grid'>
            {FEATURES.map(feature => (
              <div key={feature.slug} className='docs-feature-card'>
                <MntHeading variant='h4'>{feature.title}</MntHeading>
                <MntParagraph className='docs-feature-desc'>{feature.description}</MntParagraph>
                <div className='docs-feature-tags'>
                  {feature.tags.map(tag => (
                    <MntTag key={tag} size='s' color='surface-raised'>
                      {tag}
                    </MntTag>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </MntContainer>
      </section>

      <section className='docs-get-started'>
        <MntContainer size='wide'>
          <div className='docs-get-started-content'>
            <MntHeading variant='h2'>Ready to build?</MntHeading>
            <MntParagraph className='docs-get-started-lead'>
              Install Mountain UI in seconds and start building accessible, beautiful interfaces.
            </MntParagraph>
            <div className='docs-get-started-actions'>
              <Link href='/getting-started' className='docs-primary-action'>
                Install Mountain UI →
              </Link>
              <Link href='/reference/components' className='docs-secondary-action'>
                Browse all components →
              </Link>
            </div>
          </div>
        </MntContainer>
      </section>
    </div>
  );
}

const FEATURES = [
  {
    slug: 'components',
    title: 'Components',
    description: '32 accessible primitives and composed interface patterns.',
    tags: ['32 components', 'Atomic design', 'Accessible']
  },
  {
    slug: 'hooks',
    title: 'Hooks',
    description: 'Browser, state, event, storage, and preference behavior for React.',
    tags: ['13 hooks', 'State management', 'Browser APIs']
  },
  {
    slug: 'utils',
    title: 'Utilities',
    description: 'Small functions shared across applications and Mountain UI packages.',
    tags: ['14 functions', 'Type-safe', 'Tree-shakeable']
  },
  {
    slug: 'icons',
    title: 'Icons',
    description: 'A generated React icon catalog with consistent sizing and theming.',
    tags: ['1,205 icons', 'SVG-based', 'Theme-aware']
  }
];

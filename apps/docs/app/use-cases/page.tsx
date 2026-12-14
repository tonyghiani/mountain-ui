'use client';

import { MntContainer, MntHeading, MntParagraph, MntTag } from '@mountain-ui/react-components';

import { DocsPageHeader } from '../../components/docs_page_header';

/** Renders practical adoption guides. Next.js requires this default route export. */
export default function UseCasesPage() {
  return (
    <MntContainer size='wide' className='docs-page' data-testid='use-cases-page'>
      <DocsPageHeader
        eyebrow='Adoption trails'
        title='Use cases'
        description='Follow practical interface scenarios from the first primitive to a complete, accessible composition.'
      />
      <div className='docs-example-list'>
        {USE_CASES.map(useCase => (
          <a
            key={useCase.slug}
            href={`/reference/${useCase.package}/#example-${useCase.slug}`}
            className='docs-api-index-link'
          >
            <div className='docs-example-stage'>
              <MntHeading variant='h3'>{useCase.title}</MntHeading>
              <MntParagraph className='docs-feature-desc'>{useCase.description}</MntParagraph>
              <div className='docs-feature-tags'>
                {useCase.tags.map(tag => (
                  <MntTag key={tag} size='s' color='surface-raised'>
                    {tag}
                  </MntTag>
                ))}
              </div>
            </div>
          </a>
        ))}
      </div>
    </MntContainer>
  );
}

const USE_CASES = [
  {
    slug: 'theme-switcher',
    title: 'Theme Switcher',
    description:
      'Persist user theme preferences across sessions with useDarkMode and localStorage.',
    tags: ['useDarkMode', 'localStorage', 'theme'],
    package: 'hooks'
  },
  {
    slug: 'controlled-modal',
    title: 'Controlled Modal',
    description:
      'Drive a dialog open/close state with useBoolean and the public MntModal component.',
    tags: ['useBoolean', 'MntModal', 'forms'],
    package: 'components'
  },
  {
    slug: 'search-filter',
    title: 'Search Filter',
    description: 'Filter a list of items based on user input with useLocalStorage for persistence.',
    tags: ['useLocalStorage', 'MntInput', 'MntList'],
    package: 'components'
  },
  {
    slug: 'debounced-input',
    title: 'Debounced Input',
    description: 'Delay API calls while typing with the debounce utility.',
    tags: ['debounce', 'MntInput', 'useLocalStorage'],
    package: 'utils'
  },
  {
    slug: 'icon-gallery',
    title: 'Icon Gallery',
    description: 'Search and filter the 1,205-icon catalog with MntIcon.',
    tags: ['MntIcon', 'MntInput', 'MntList'],
    package: 'icons'
  }
];

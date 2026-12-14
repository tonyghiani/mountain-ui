import { MntContainer } from '@mountain-ui/react-components';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';

import { ApiReferenceView } from '../../../../components/api_reference_view';
import { DocsPageHeader } from '../../../../components/docs_page_header';
import { ExamplePreview } from '../../../../components/example_preview';
import { DOCUMENTATION_ENTRIES, getDocumentationEntry } from '../../../../content/registry';
import { isPackageSlug } from '../../../../content/manifest';
import { getApiReference } from '../../../../lib/api_reference';
import { readExampleSource } from '../../../../lib/examples';

interface IApiReferencePageProps {
  params: Promise<{ package: string; slug: string }>;
}

/** Enumerates every manifest-owned API route for the static export. */
export function generateStaticParams(): { package: string; slug: string }[] {
  return DOCUMENTATION_ENTRIES.map(entry => ({ package: entry.package, slug: entry.slug }));
}

/** Resolves one API page title and description. */
export async function generateMetadata({ params }: IApiReferencePageProps): Promise<Metadata> {
  const { package: packageSlug, slug } = await params;
  const entry = DOCUMENTATION_ENTRIES.find(
    item => item.package === packageSlug && item.slug === slug
  );

  return { title: entry?.title ?? 'Reference', description: entry?.summary };
}

/** Renders one generated API reference. Next.js requires this default route export. */
export default async function ApiReferencePage({ params }: IApiReferencePageProps) {
  const { package: packageSlug, slug } = await params;

  if (!isPackageSlug(packageSlug)) {
    notFound();
  }

  const entry = getDocumentationEntry({ packageSlug, slug });

  if (!entry) {
    notFound();
  }

  const reference = getApiReference({ packageSlug: entry.package, apiName: entry.apiName });
  if (!reference) {
    notFound();
  }

  const examples = await Promise.all(
    (entry.examples ?? []).map(async example => ({
      ...example,
      source: await readExampleSource(example.sourcePath)
    }))
  );

  return (
    <MntContainer
      size='wide'
      className='docs-page'
      data-testid='api-reference-page'
      data-pagefind-filter={`package:${entry.package}`}
      data-pagefind-meta={`kind:${entry.kind}`}
    >
      <DocsPageHeader eyebrow={entry.kind} title={entry.title} description={entry.summary} />
      <div id='examples' className='docs-example-list'>
        {examples.map(example => (
          <ExamplePreview
            key={example.slug}
            slug={example.slug}
            title={example.title}
            description={example.description}
            source={example.source}
            component={example.component}
          />
        ))}
      </div>
      <ApiReferenceView reference={reference} />
    </MntContainer>
  );
}

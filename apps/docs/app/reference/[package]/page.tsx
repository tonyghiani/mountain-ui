import { MntContainer, MntParagraph } from '@mountain-ui/react-components';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';

import { DocsPageHeader } from '../../../components/docs_page_header';
import { PACKAGE_SUMMARIES } from '../../../content/navigation';

interface IPackageReferencePageProps {
  params: Promise<{ package: string }>;
}

/** Enumerates package routes included in the static export. */
export function generateStaticParams(): { package: string }[] {
  return PACKAGE_SUMMARIES.map(item => ({ package: item.slug }));
}

/** Resolves package-specific metadata during the static export. */
export async function generateMetadata({ params }: IPackageReferencePageProps): Promise<Metadata> {
  const { package: packageSlug } = await params;
  const summary = PACKAGE_SUMMARIES.find(item => item.slug === packageSlug);

  return { title: summary ? `${summary.name} reference` : 'Reference' };
}

/** Renders one package reference. Next.js requires this default route export. */
export default async function PackageReferencePage({ params }: IPackageReferencePageProps) {
  const { package: packageSlug } = await params;
  const summary = PACKAGE_SUMMARIES.find(item => item.slug === packageSlug);

  if (!summary) {
    notFound();
  }

  return (
    <MntContainer size='wide' className='docs-page' data-testid='package-reference-page'>
      <DocsPageHeader
        eyebrow={summary.count}
        title={`${summary.name} reference`}
        description={summary.description}
      />
      <MntParagraph>
        The generated API index and curated {summary.name.toLowerCase()} guides are assembled from
        this package&apos;s documentation manifest.
      </MntParagraph>
    </MntContainer>
  );
}

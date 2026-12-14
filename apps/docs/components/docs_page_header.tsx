import { MntHeading, MntParagraph } from '@mountain-ui/react-components';

interface IDocsPageHeaderProps {
  eyebrow: string;
  title: string;
  description: string;
}

/** Common introduction for static documentation destinations. */
export function DocsPageHeader({ eyebrow, title, description }: IDocsPageHeaderProps) {
  return (
    <header className='docs-page-header' data-testid='docs-page-header'>
      <p className='docs-eyebrow'>{eyebrow}</p>
      <MntHeading variant='h1'>{title}</MntHeading>
      <MntParagraph className='docs-lead'>{description}</MntParagraph>
    </header>
  );
}

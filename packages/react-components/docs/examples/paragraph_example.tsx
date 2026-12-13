'use client';

import { MntParagraph } from '@mountain-ui/react-components';

export function ParagraphExample() {
  return (
    <div data-testid='paragraph-example'>
      <MntParagraph>
        This is a body paragraph with standard typography. It uses the base text size and line
        height for comfortable reading in long-form content.
      </MntParagraph>
      <MntParagraph>
        Paragraphs can contain multiple sentences and flow naturally within the document layout.
      </MntParagraph>
    </div>
  );
}

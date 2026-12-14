'use client';

import { MntAccordion } from '@mountain-ui/react-components';

export function AccordionExample() {
  return (
    <div data-testid='accordion-example' style={{ maxWidth: '32rem' }}>
      <MntAccordion defaultExpanded={true}>
        <MntAccordion.Summary>What is Mountain UI?</MntAccordion.Summary>
        <MntAccordion.Detail>
          Mountain UI is a React component library for building modern UIs.
        </MntAccordion.Detail>
      </MntAccordion>
      <MntAccordion defaultExpanded={false}>
        <MntAccordion.Summary>How do I install it?</MntAccordion.Summary>
        <MntAccordion.Detail>
          Install it with pnpm add @mountain-ui/react-components.
        </MntAccordion.Detail>
      </MntAccordion>
      <MntAccordion defaultExpanded={false}>
        <MntAccordion.Summary>Can I customize it?</MntAccordion.Summary>
        <MntAccordion.Detail>
          Yes, all components support Tailwind CSS class overrides.
        </MntAccordion.Detail>
      </MntAccordion>
    </div>
  );
}

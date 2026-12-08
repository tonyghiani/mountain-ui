import React, { useContext, useId } from 'react';
import mnt from 'react-mnt';
import { useToggle } from '@mountain-ui/react-hooks';

export interface AccordionProps extends StyledAccordionSummaryClick {
  /**
   * Controlled value for the accordion expansion
   */
  expanded?: boolean;
  /**
   * Uncontrolled default value for the accordion expansion
   */
  defaultExpanded?: boolean;
  /**
   * Max height the accordion can expand to
   */
  maxHeight?: number;
}

const StyledAccordion = mnt('div')<AccordionProps>`
  mnt-accordion
`;

const StyledAccordionSummary = mnt('button')`
  mnt-accordion-summary
`;
type StyledAccordionSummaryClick = Pick<
  React.ComponentProps<typeof StyledAccordionSummary>,
  'onClick' | 'children'
>;

const StyledAccordionDetail = mnt('div')<{ shouldOverflow: boolean }>`
  mnt-accordion-detail
  ${({ shouldOverflow }) => (shouldOverflow ? 'overflow-auto' : 'overflow-hidden')}
`;

export type MntAccordionSummaryProps = React.ComponentProps<typeof StyledAccordionSummary>;
export type MntAccordionDetailProps = Omit<
  React.ComponentProps<typeof StyledAccordionDetail>,
  'shouldOverflow'
>;

interface MntAccordionContext extends Pick<AccordionProps, 'expanded' | 'maxHeight'> {
  detailId: string;
  onClick: NonNullable<MntAccordionSummaryProps['onClick']>;
}

const AccordionContext = React.createContext<MntAccordionContext | null>(null);

export type MntAccordionProps = React.ComponentPropsWithRef<typeof StyledAccordion>;

/**
 * Accordion component for displaying collapsible sections, optimizing space and organizing content hierarchically.
 * Improves UI efficiency and readability, allowing users to toggle and view information selectively.
 */
export const MntAccordion = ({
  expanded,
  defaultExpanded = false,
  onClick,
  maxHeight = null,
  ...props
}: AccordionProps) => {
  const [isExpanded, toggleExpanded] = useToggle(defaultExpanded);
  const detailId = useId();

  const context: MntAccordionContext = {
    detailId,
    maxHeight,
    expanded: expanded ?? isExpanded,
    onClick: event => {
      onClick?.(event);
      // A controlled accordion ignores this state, so only the caller can expand it.
      toggleExpanded();
    }
  };

  return (
    <AccordionContext.Provider value={context}>
      <StyledAccordion {...props} />
    </AccordionContext.Provider>
  );
};

/**
 * A button that toggles the accordion. Its content is the button's content, so it must not hold
 * headings or other interactive elements. Wrap it in a heading to keep it in heading navigation.
 * A custom `id` on the Detail needs the same value passed
 * here as `aria-controls`.
 */
MntAccordion.Summary = function AccordionSummary({ onClick, ...props }: MntAccordionSummaryProps) {
  const accordion = useContext(AccordionContext);

  const handleClick = (event: React.MouseEvent<HTMLButtonElement>) => {
    onClick?.(event);
    accordion.onClick(event);
  };

  return (
    <StyledAccordionSummary
      type='button'
      aria-expanded={accordion.expanded}
      aria-controls={accordion.detailId}
      {...props}
      onClick={handleClick}
    />
  );
};

MntAccordion.Detail = function AccordionDetail({
  inert,
  style,
  ...props
}: MntAccordionDetailProps) {
  const { detailId, expanded, maxHeight } = useContext(AccordionContext);

  const shouldOverflow = Boolean(expanded && maxHeight);

  return (
    <StyledAccordionDetail
      id={detailId}
      shouldOverflow={shouldOverflow}
      {...props}
      // An expanded panel sizes itself, so content that grows or reflows is never clipped.
      style={{ maxHeight: maxHeight ?? undefined, ...style, height: expanded ? 'auto' : 0 }}
      inert={!expanded || inert}
    />
  );
};

MntAccordion.displayName = 'MntAccordion';

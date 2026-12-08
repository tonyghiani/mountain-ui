import React from 'react';
import mnt from 'react-mnt';

export interface BreadcrumbsProps {
  /**
   * Optional separator to use between breadcrumbs
   */
  separator?: string;
}

const StyledBreadcrumbs = mnt('nav')<BreadcrumbsProps>`
  mnt-breadcrumbs
`;

export type MntBreadcrumbsProps = React.ComponentPropsWithRef<typeof StyledBreadcrumbs>;

/**
 * Breadcrums component for displaying breadcrumb navigation.
 * Put `aria-current="page"` on the last item, so screen readers announce it as the current page.
 */
export const MntBreadcrumbs = ({
  children,
  separator = '/',
  'aria-label': ariaLabel = 'Breadcrumb',
  ...props
}: MntBreadcrumbsProps) => {
  // `toArray` drops the `false` and `null` of conditional crumbs, which would otherwise leave empty items.
  const liChildren = React.Children.map(React.Children.toArray(children), (child, index) => (
    <li>
      {index > 0 && (
        <span className='mnt-breadcrumbs-separator' aria-hidden='true'>
          {separator}
        </span>
      )}
      {child}
    </li>
  ));

  return (
    <StyledBreadcrumbs aria-label={ariaLabel} {...props}>
      <ol>{liChildren}</ol>
    </StyledBreadcrumbs>
  );
};

MntBreadcrumbs.displayName = 'MntBreadcrumbs';

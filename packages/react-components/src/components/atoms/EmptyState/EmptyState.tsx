import React from 'react';
import mnt from 'react-mnt';

const EmptyStateContainer = mnt('div')`
  mnt-empty-state
`;

export interface MntEmptyStateProps extends Omit<
  React.ComponentProps<typeof EmptyStateContainer>,
  'title'
> {
  /**
   * What is empty
   */
  title: React.ReactNode;
  /**
   * Why it is empty, or what to do about it
   */
  description?: React.ReactNode;
  /**
   * Decorative icon shown above the title
   */
  icon?: React.ReactNode;
  /**
   * A button or link to fill the empty space
   */
  action?: React.ReactNode;
}

/**
 * EmptyState component to fill a view that has no content yet, centred in its container.
 */
export const MntEmptyState = ({
  title,
  description,
  icon,
  action,
  ...props
}: MntEmptyStateProps) => (
  <EmptyStateContainer {...props}>
    {!!icon && (
      <div className='mnt-empty-state-icon' aria-hidden='true'>
        {icon}
      </div>
    )}
    <p className='mnt-empty-state-title'>{title}</p>
    {!!description && <p className='mnt-empty-state-description'>{description}</p>}
    {!!action && <div className='mnt-empty-state-action'>{action}</div>}
  </EmptyStateContainer>
);

MntEmptyState.displayName = 'MntEmptyState';

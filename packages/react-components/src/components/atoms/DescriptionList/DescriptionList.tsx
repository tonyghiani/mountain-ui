import React from 'react';

export const DESCRIPTION_LIST_LAYOUTS = {
  stacked: 'mnt-dl-stacked',
  columns: 'mnt-dl-columns'
} as const;

export type MntDescriptionListLayout = keyof typeof DESCRIPTION_LIST_LAYOUTS;

export interface MntDescriptionListItem {
  term: React.ReactNode;
  description: React.ReactNode;
}

export interface MntDescriptionListProps extends Omit<
  React.ComponentPropsWithRef<'dl'>,
  'children'
> {
  items: MntDescriptionListItem[];
  /**
   * "stacked" puts each description under its term, "columns" puts terms and descriptions side by side
   */
  layout?: MntDescriptionListLayout;
}

/**
 * Description list component to display term and description pairs, such as the details of a record.
 */
export function MntDescriptionList({
  items,
  layout = 'stacked',
  className,
  ...props
}: MntDescriptionListProps) {
  const listClasses = ['mnt-dl', DESCRIPTION_LIST_LAYOUTS[layout], className]
    .filter(Boolean)
    .join(' ');

  return (
    <dl className={listClasses} {...props}>
      {items.map((item, index) => (
        // Terms are nodes and may repeat, so the position is the only stable key.
        <div key={index} className='mnt-dl-group'>
          <dt className='mnt-dl-term'>{item.term}</dt>
          <dd className='mnt-dl-description'>{item.description}</dd>
        </div>
      ))}
    </dl>
  );
}

MntDescriptionList.displayName = 'MntDescriptionList';

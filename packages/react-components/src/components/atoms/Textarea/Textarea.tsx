import React, { forwardRef } from 'react';
import mnt from 'react-mnt';

import { INPUT_STATUS, type MntInputSize, type MntInputStatus } from '../Input/Input';

const TEXTAREA_SIZES = {
  xs: 'text-caption px-3 py-2',
  s: 'text-secondaryBody px-3 py-2',
  m: 'text-body px-4 py-3',
  l: 'text-body px-5 py-4',
  xl: 'text-h5 px-5 py-4'
} as const satisfies Record<MntInputSize, string>;

const StyledTextarea = mnt('textarea')`
  mnt-textarea
`;

export interface MntTextareaProps extends React.ComponentPropsWithoutRef<'textarea'> {
  /**
   * Size of the textarea, matching the `MntInput` sizes.
   */
  size?: MntInputSize;
  /**
   * Status of the textarea, matching the `MntInput` status colours.
   */
  status?: MntInputStatus;
}

/**
 * Multi-line text input with the `MntInput` look.
 * Forwards every native textarea prop and its ref to the `<textarea>` element.
 */
export const MntTextarea = forwardRef<HTMLTextAreaElement, MntTextareaProps>(
  ({ className, rows = 3, size = 'm', status = 'default', ...props }, ref) => {
    const classes = [TEXTAREA_SIZES[size], INPUT_STATUS[status], className]
      .filter(Boolean)
      .join(' ');

    return <StyledTextarea ref={ref} className={classes} rows={rows} {...props} />;
  }
);

MntTextarea.displayName = 'MntTextarea';

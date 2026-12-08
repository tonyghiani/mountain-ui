import React, { forwardRef } from 'react';
import mnt from 'react-mnt';

import { INPUT_STATUS, type MntInputSize, type MntInputStatus } from '../Input/Input';

const SELECT_SIZES = {
  xs: 'text-caption px-3 py-2',
  s: 'text-secondaryBody px-3 py-2',
  m: 'text-body px-4 py-2.5',
  l: 'text-body px-5 py-3',
  xl: 'text-h5 px-5 py-3.5'
} as const satisfies Record<MntInputSize, string>;

const StyledSelect = mnt('select')`
  mnt-select
`;

export interface MntSelectOption {
  value: string;
  label: string;
  disabled?: boolean;
}

interface MntSelectBaseProps extends Omit<
  React.ComponentPropsWithoutRef<'select'>,
  'children' | 'defaultValue' | 'multiple' | 'size' | 'value'
> {
  /**
   * Options rendered as native `<option>` elements, in order.
   */
  options: MntSelectOption[];
  /**
   * Size of the select, matching the `MntInput` sizes.
   */
  size?: MntInputSize;
  /**
   * Status of the select, matching the `MntInput` status colours.
   */
  status?: MntInputStatus;
}

interface MntSingleSelectProps extends MntSelectBaseProps {
  multiple?: false;
  value?: string;
  defaultValue?: string;
}

interface MntMultipleSelectProps extends MntSelectBaseProps {
  multiple: true;
  value?: string[];
  defaultValue?: string[];
}

export type MntSelectProps = MntSingleSelectProps | MntMultipleSelectProps;

/**
 * Native `<select>` with the `MntInput` look.
 * With `multiple`, `value` and `defaultValue` are `string[]`. Every other native prop and the ref go to the `<select>`.
 */
export const MntSelect = forwardRef<HTMLSelectElement, MntSelectProps>(
  ({ className, options, size = 'm', status = 'default', ...props }, ref) => {
    const classes = [SELECT_SIZES[size], INPUT_STATUS[status], className].filter(Boolean).join(' ');

    return (
      <StyledSelect ref={ref} className={classes} {...props}>
        {options.map(option => (
          <option key={option.value} value={option.value} disabled={option.disabled}>
            {option.label}
          </option>
        ))}
      </StyledSelect>
    );
  }
);

MntSelect.displayName = 'MntSelect';

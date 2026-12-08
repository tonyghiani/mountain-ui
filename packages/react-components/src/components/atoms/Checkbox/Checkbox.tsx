import React, { forwardRef, useEffect, useImperativeHandle, useRef } from 'react';
import mnt from 'react-mnt';

const CheckboxLabel = mnt('label')`
  mnt-checkbox
`;

const CheckboxInput = mnt('input')`
  mnt-checkbox-input
`;

export interface MntCheckboxProps extends Omit<React.ComponentPropsWithoutRef<'input'>, 'type'> {
  /**
   * Shows the mixed state, for a checkbox that stands for a partly checked group.
   * The DOM has no attribute for it, so it is set on the element after render.
   */
  indeterminate?: boolean;
  /**
   * Visible label. Children are used when it is not set.
   */
  label?: React.ReactNode;
  /**
   * Class for the `<label>` root. `className` goes to the `<input>`.
   */
  containerClassName?: string;
  'data-testid'?: string;
}

/**
 * Native checkbox wrapped in its visible label.
 * Every native input prop and the ref go to the `<input>`; `data-testid` goes to the root `<label>`.
 */
export const MntCheckbox = forwardRef<HTMLInputElement, MntCheckboxProps>(
  (
    {
      children,
      containerClassName,
      'data-testid': dataTestId,
      indeterminate = false,
      label,
      ...props
    },
    ref
  ) => {
    const inputRef = useRef<HTMLInputElement>(null);

    useImperativeHandle(ref, () => inputRef.current as HTMLInputElement, []);

    useEffect(() => {
      if (inputRef.current) {
        inputRef.current.indeterminate = indeterminate;
      }
    }, [indeterminate]);

    return (
      <CheckboxLabel className={containerClassName} data-testid={dataTestId}>
        <CheckboxInput ref={inputRef} type='checkbox' {...props} />
        <span>{label ?? children}</span>
      </CheckboxLabel>
    );
  }
);

MntCheckbox.displayName = 'MntCheckbox';

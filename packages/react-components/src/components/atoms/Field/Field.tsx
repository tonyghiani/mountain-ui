import React, { cloneElement, useId } from 'react';
import mnt from 'react-mnt';

const FieldContainer = mnt('div')`
  mnt-field
`;

const FieldLabel = mnt('label')`
  mnt-field-label
`;

const FieldHint = mnt('p')`
  mnt-field-hint
`;

const FieldError = mnt('p')`
  mnt-field-error
`;

/**
 * Props `MntField` sets on its control.
 */
export interface MntFieldControlProps {
  id?: string;
  'aria-describedby'?: string;
  'aria-invalid'?: boolean;
  required?: boolean;
}

export interface MntFieldProps extends Omit<React.ComponentPropsWithoutRef<'div'>, 'children'> {
  /**
   * The one control this field labels, such as `MntInput`, `MntTextarea` or `MntSelect`.
   * It must pass `id`, `aria-describedby`, `aria-invalid` and `required` on to its form element.
   * `MntCheckbox` carries its own label, so it does not go in a field.
   */
  children: React.ReactElement<MntFieldControlProps>;
  /**
   * Error message. When set, the control gets `aria-invalid` and is described by it.
   */
  error?: React.ReactNode;
  /**
   * Help text shown under the control, which describes it.
   */
  hint?: React.ReactNode;
  /**
   * Visible label, linked to the control through `htmlFor`.
   */
  label: React.ReactNode;
  /**
   * Shows a required marker and sets `required` on the control.
   */
  required?: boolean;
}

/**
 * Labels one form control and wires it to its hint and error for assistive technology.
 * The control keeps an `id` it already has; otherwise the field generates one.
 */
export const MntField = ({
  children,
  error,
  hint,
  label,
  required = false,
  ...props
}: MntFieldProps) => {
  const generatedId = useId();
  const controlId = children.props.id ?? generatedId;
  const hintId = `${controlId}-hint`;
  const errorId = `${controlId}-error`;
  const hasHint = Boolean(hint);
  const hasError = Boolean(error);

  const describedBy = [
    children.props['aria-describedby'],
    hasHint ? hintId : undefined,
    hasError ? errorId : undefined
  ]
    .filter(Boolean)
    .join(' ');

  // Only set what the field owns, so a control's own aria-invalid or required survives when the field leaves them unset.
  const control = cloneElement(children, {
    id: controlId,
    'aria-describedby': describedBy || undefined,
    ...(hasError && { 'aria-invalid': true }),
    ...(required && { required: true })
  });

  return (
    <FieldContainer {...props}>
      <FieldLabel htmlFor={controlId}>
        {label}
        {required && (
          <span className='mnt-field-required' aria-hidden='true'>
            *
          </span>
        )}
      </FieldLabel>
      {control}
      {hasHint && <FieldHint id={hintId}>{hint}</FieldHint>}
      {hasError && <FieldError id={errorId}>{error}</FieldError>}
    </FieldContainer>
  );
};

MntField.displayName = 'MntField';

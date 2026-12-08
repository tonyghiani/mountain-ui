import React from 'react';
import mnt from 'react-mnt';

import { MntVisuallyHidden } from '../VisuallyHidden';

export const SPINNER_SIZES = {
  s: 'size-4 border-2',
  m: 'size-6 border-[3px]',
  l: 'size-10 border-4'
} as const;

export type MntSpinnerSize = keyof typeof SPINNER_SIZES;

interface SpinnerCircleProps {
  size: MntSpinnerSize;
}

const SpinnerContainer = mnt('span')`
  mnt-spinner
`;

const SpinnerCircle = mnt('span')<SpinnerCircleProps>`
  mnt-spinner-circle
  ${({ size }) => SPINNER_SIZES[size]}
`;

export interface MntSpinnerProps extends React.ComponentProps<typeof SpinnerContainer> {
  /**
   * Spinner size
   */
  size?: MntSpinnerSize;
  /**
   * Text announced to screen readers, hidden from view
   */
  label?: string;
}

/**
 * Spinner component to show that content is loading.
 * It inherits the text color and announces its label as a status.
 */
export const MntSpinner = ({ size = 'm', label = 'Loading', ...props }: MntSpinnerProps) => (
  <SpinnerContainer role='status' {...props}>
    <SpinnerCircle size={size} aria-hidden='true' />
    <MntVisuallyHidden>{label}</MntVisuallyHidden>
  </SpinnerContainer>
);

MntSpinner.displayName = 'MntSpinner';

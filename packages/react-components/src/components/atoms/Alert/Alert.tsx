import React from 'react';
import mnt from 'react-mnt';

import { MntButtonColor, MntIconButton } from '../Button';

import { DismissIcon } from './DismissIcon';

export const ALERT_COLORS = {
  info: 'mnt-alert-info',
  success: 'mnt-alert-success',
  warning: 'mnt-alert-warning',
  danger: 'mnt-alert-danger'
} as const;

export type MntAlertColor = keyof typeof ALERT_COLORS;

const DISMISS_BUTTON_COLORS: Record<MntAlertColor, MntButtonColor> = {
  info: 'primary',
  success: 'success',
  warning: 'warning',
  danger: 'danger'
};

interface AlertContainerProps {
  color: MntAlertColor;
}

const AlertContainer = mnt('div')<AlertContainerProps>`
  mnt-alert
  ${({ color }) => ALERT_COLORS[color]}
`;

export interface MntAlertProps extends Omit<
  React.ComponentProps<typeof AlertContainer>,
  'color' | 'title'
> {
  /**
   * Alert color, which also sets its role: `alert` for warning and danger, `status` otherwise
   */
  color?: MntAlertColor;
  /**
   * Alert title
   */
  title: React.ReactNode;
  /**
   * Buttons or links shown under the content
   */
  actions?: React.ReactNode;
  /**
   * Shows a dismiss button that calls this handler
   */
  onDismiss?: () => void;
  /**
   * Accessible label of the dismiss button
   */
  dismissLabel?: string;
}

/**
 * Alert component to show a message inline, colored by its importance.
 * Warning and danger alerts are announced right away; info and success ones politely.
 */
export const MntAlert = ({
  color = 'info',
  title,
  children,
  actions,
  onDismiss,
  dismissLabel = 'Dismiss',
  ...props
}: MntAlertProps) => {
  const role = color === 'warning' || color === 'danger' ? 'alert' : 'status';

  return (
    <AlertContainer role={role} color={color} {...props}>
      <div className='mnt-alert-body'>
        <p className='mnt-alert-title'>{title}</p>
        {children && <div>{children}</div>}
        {actions && <div className='mnt-alert-actions'>{actions}</div>}
      </div>
      {onDismiss && (
        <MntIconButton
          variant='text'
          size='s'
          color={DISMISS_BUTTON_COLORS[color]}
          icon={<DismissIcon />}
          onClick={onDismiss}
          aria-label={dismissLabel}
        />
      )}
    </AlertContainer>
  );
};

MntAlert.displayName = 'MntAlert';

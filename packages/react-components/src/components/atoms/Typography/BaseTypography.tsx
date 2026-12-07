import mnt from 'react-mnt';

export const TEXT_GRADIENT_DIRECTIONS = {
  t: 'bg-linear-to-t',
  tr: 'bg-linear-to-tr',
  r: 'bg-linear-to-r',
  br: 'bg-linear-to-br',
  b: 'bg-linear-to-b',
  bl: 'bg-linear-to-bl',
  l: 'bg-linear-to-l',
  tl: 'bg-linear-to-tl'
} as const;

export type MntTextGradientDirection = keyof typeof TEXT_GRADIENT_DIRECTIONS;
export interface TextGradientOptions {
  from: string;
  to?: string;
  direction?: MntTextGradientDirection;
}

export interface BaseTypographyProps {
  /**
   * Text should be uncopyable.
   */
  uncopyable?: boolean;
  /**
   * Text should be bold.
   */
  bold?: boolean;
  /**
   * Text should be wrapped in ellipsis.
   */
  truncate?: boolean;
  /**
   * Text should be underlined.
   */
  underline?: boolean;
  /**
   * Text have gradient color.
   */
  gradient?: TextGradientOptions;
}

export const MntBaseTypography = mnt('span')<BaseTypographyProps>`
  ${({ bold }) => (bold ? 'font-bold' : '')}
  ${({ gradient }) =>
    gradient
      ? `text-transparent bg-clip-text ${TEXT_GRADIENT_DIRECTIONS[gradient.direction ?? 'r']} ${
          gradient.from
        } ${gradient.to ? gradient.to : ''}`
      : ''}
  ${({ truncate }) => (truncate ? 'truncate' : '')}
  ${({ uncopyable }) => (uncopyable ? 'select-none' : '')}
  ${({ underline }) => (underline ? 'underline underline-offset-4' : '')}
`;

export type MntBaseTypographyProps = React.ComponentPropsWithRef<typeof MntBaseTypography>;

MntBaseTypography.displayName = 'MntBaseTypography';

import React, { useId, useRef } from 'react';
import mnt from 'react-mnt';

interface AppShellProps {
  /**
   * Sidebar content, rendered inside a `nav` landmark on the left
   */
  navigation?: React.ReactNode;
  /**
   * Accessible name of the navigation landmark
   */
  navigationLabel?: string;
  /**
   * Top bar content, rendered inside a `header` landmark
   */
  header?: React.ReactNode;
  /**
   * Full-width strip at the bottom, rendered inside a `footer` landmark
   */
  footer?: React.ReactNode;
  /**
   * Label of the link that moves focus past the navigation to the main content
   */
  skipLinkLabel?: string;
  /**
   * Main content. Only this area scrolls.
   */
  children?: React.ReactNode;
}

const StyledAppShell = mnt('div')`
  mnt-app-shell
`;

export type MntAppShellProps = AppShellProps &
  Omit<React.ComponentPropsWithRef<typeof StyledAppShell>, keyof AppShellProps>;

/**
 * Page layout with a header, a left navigation sidebar, a scrolling main area and a footer.
 * A "Skip to content" link comes first in tab order.
 */
export const MntAppShell = ({
  navigation,
  navigationLabel,
  header,
  footer,
  skipLinkLabel = 'Skip to content',
  children,
  ...props
}: MntAppShellProps) => {
  const mainId = useId();
  const mainRef = useRef<HTMLElement>(null);

  // Moving focus here instead of following the hash leaves the URL alone, which a client router may own.
  // The href stays so the element is a real link for keyboard and screen reader users.
  const handleSkip = (event: React.MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault();
    mainRef.current?.focus();
  };

  return (
    <StyledAppShell {...props}>
      <a href={`#${mainId}`} className='mnt-app-shell-skip-link' onClick={handleSkip}>
        {skipLinkLabel}
      </a>
      {Boolean(header) && <header className='mnt-app-shell-header'>{header}</header>}
      {Boolean(navigation) && (
        <nav className='mnt-app-shell-nav' aria-label={navigationLabel}>
          {navigation}
        </nav>
      )}
      <main id={mainId} ref={mainRef} tabIndex={-1} className='mnt-app-shell-main'>
        {children}
      </main>
      {Boolean(footer) && <footer className='mnt-app-shell-footer'>{footer}</footer>}
    </StyledAppShell>
  );
};

MntAppShell.displayName = 'MntAppShell';

interface NavItemBaseProps {
  /**
   * Marks the item as the current page with `aria-current="page"`
   */
  isActive?: boolean;
  /**
   * Optional count shown after the label
   */
  badge?: number;
}

type NavItemLinkProps = NavItemBaseProps &
  Omit<React.ComponentPropsWithRef<'a'>, keyof NavItemBaseProps> & { href: string };

type NavItemButtonProps = NavItemBaseProps &
  Omit<React.ComponentPropsWithRef<'button'>, keyof NavItemBaseProps> & { href?: undefined };

export type MntAppShellNavItemProps = NavItemLinkProps | NavItemButtonProps;

const isLinkItem = (props: MntAppShellNavItemProps): props is NavItemLinkProps =>
  props.href !== undefined;

/**
 * Navigation entry for the app shell sidebar: a link when it has an `href`, a button otherwise.
 */
MntAppShell.NavItem = function AppShellNavItem(itemProps: MntAppShellNavItemProps) {
  const { isActive, badge, children, className } = itemProps;
  // Set only when active, so a consumer's own aria-current survives on inactive items.
  const shared = {
    ...(isActive && { 'aria-current': 'page' as const }),
    className: ['mnt-app-shell-nav-item', className].filter(Boolean).join(' ')
  };
  const content = (
    <>
      <span>{children}</span>
      {badge !== undefined && <span className='mnt-app-shell-nav-badge'>{badge}</span>}
    </>
  );

  if (isLinkItem(itemProps)) {
    const { isActive: _isActive, badge: _badge, ...props } = itemProps;

    return (
      <a {...props} {...shared}>
        {content}
      </a>
    );
  }

  const { isActive: _isActive, badge: _badge, ...props } = itemProps;

  return (
    <button type='button' {...props} {...shared}>
      {content}
    </button>
  );
};

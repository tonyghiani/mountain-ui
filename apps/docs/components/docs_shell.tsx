'use client';

import { MntAppShell, MntParagraph, MntText } from '@mountain-ui/react-components';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import type { ReactNode } from 'react';

import { NAVIGATION_ITEMS } from '../content/navigation';
import { SearchDialog } from './search_dialog';
import { ThemeSwitch } from './theme_switch';

interface IDocsShellProps {
  children: ReactNode;
}

/** Shared application shell rendered with Mountain UI navigation and layout primitives. */
export function DocsShell({ children }: IDocsShellProps) {
  const pathname = usePathname();

  const navigation = NAVIGATION_ITEMS.map(item => {
    const isActive = pathname === item.href || pathname.startsWith(`${item.href}/`);

    return (
      <MntAppShell.NavItem key={item.href} href={item.href} isActive={isActive}>
        {item.label}
      </MntAppShell.NavItem>
    );
  });

  const header = (
    <div className='docs-header'>
      <Link href='/' className='docs-brand' aria-label='Mountain UI documentation home'>
        <img className='docs-brand-logo' src='/logo.png' alt='Mountain UI' width='32' height='32' />
        <MntText bold>Mountain UI</MntText>
      </Link>
      <div className='docs-header-actions'>
        <SearchDialog />
        <ThemeSwitch />
      </div>
    </div>
  );

  const footer = (
    <div className='docs-footer'>
      <MntParagraph className='text-caption text-text-muted'>
        Built with Mountain UI. Static by default, interactive where it helps.
      </MntParagraph>
    </div>
  );

  return (
    <MntAppShell
      data-testid='docs-shell'
      navigation={navigation}
      navigationLabel='Documentation'
      header={header}
      footer={footer}
    >
      {children}
    </MntAppShell>
  );
}

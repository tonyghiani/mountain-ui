import type { Metadata } from 'next';
import type { ReactNode } from 'react';

import { DocsShell } from '../components/docs_shell';
import './globals.css';

/** Supplies the default metadata inherited by documentation routes. */
export const metadata: Metadata = {
  metadataBase: new URL('https://mountain-ui.com'),
  title: {
    default: 'Mountain UI documentation',
    template: '%s | Mountain UI'
  },
  description:
    'References, executable examples, and practical use cases for Mountain UI components, hooks, utilities, and icons.',
  icons: [
    { rel: 'icon', url: '/favicon.ico' },
    { rel: 'apple-touch-icon', url: '/logo.png' }
  ]
};

/** Provides the document and shared shell. Next.js requires this default layout export. */
export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang='en' data-testid='docs-root'>
      <body className='bg-surface text-text font-normal antialiased'>
        <DocsShell>{children}</DocsShell>
      </body>
    </html>
  );
}

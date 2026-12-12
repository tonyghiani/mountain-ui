import createMDX from '@next/mdx';
import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  output: 'export',
  pageExtensions: ['ts', 'tsx', 'mdx'],
  transpilePackages: [
    '@mountain-ui/icons',
    '@mountain-ui/react-components',
    '@mountain-ui/react-hooks',
    '@mountain-ui/utils'
  ]
};

const withMDX = createMDX({});

/** Exports the static documentation application with MDX support. */
export default withMDX(nextConfig);

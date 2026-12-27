import { createMDX } from 'fumadocs-mdx/next';
import path from 'node:path';

const withMDX = createMDX();

/** @type {import('next').NextConfig} */
const config = {
  output: 'export',
  trailingSlash: true,
  images: {
    unoptimized: true,
  },
  turbopack: {
    resolveAlias: {
      'next-themes': './src/lib/next-themes-shim.tsx',
    },
  },
  webpack(webpackConfig) {
    webpackConfig.resolve.alias['next-themes'] = path.resolve(
      process.cwd(),
      'src/lib/next-themes-shim.tsx',
    );
    return webpackConfig;
  },
};

export default withMDX(config);

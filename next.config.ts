import withSerwistInit from '@serwist/next';
import { NextConfig } from 'next';
import createNextIntlPlugin from 'next-intl/plugin';

const isDev = process.env.NODE_ENV !== 'production';

const withSerwist = withSerwistInit({
  disable: isDev,
  swSrc: 'serviceWorker/index.ts',
  swDest: 'public/sw.js',
  reloadOnOnline: false,
});

const withNextIntl = createNextIntlPlugin();

const nextConfig = { output: 'standalone' } satisfies NextConfig;

export default withNextIntl(withSerwist({ ...nextConfig }));

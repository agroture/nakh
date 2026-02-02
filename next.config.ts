import withSerwistInit from '@serwist/next';
import { NextConfig } from 'next';
import createNextIntlPlugin from 'next-intl/plugin';

const output = process.env.NEXT_OUTPUT;
const isDev = process.env.NODE_ENV !== 'production';

if (output !== 'standalone' && output !== 'export' && output !== undefined) {
  throw Error('Invalid value for NEXT_OUTPUT');
}

const withSerwist = withSerwistInit({
  disable: isDev,
  swSrc: 'serviceWorker/index.ts',
  swDest: 'public/sw.js',
  reloadOnOnline: false,
});

const withNextIntl = createNextIntlPlugin();

const nextConfig = { output } satisfies NextConfig;

export default withNextIntl(withSerwist({ ...nextConfig }));

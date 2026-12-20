import type { NextConfig } from 'next';
import type { RemotePattern } from 'next/dist/shared/lib/image-config';

const strapi = new URL(process.env.STRAPI_URL ?? 'http://127.0.0.1:1337');
const isLocal = ['localhost', '127.0.0.1', '::1'].includes(strapi.hostname);

const remotePatterns: RemotePattern[] = [
  {
    protocol: strapi.protocol.replace(':', '') as 'http' | 'https',
    hostname: strapi.hostname,
    port: strapi.port,
    pathname: '/uploads/**',
  },
];
// Production media lives on S3/CDN (e.g. https://bucket.s3.ca-central-1.amazonaws.com).
if (process.env.MEDIA_HOST) remotePatterns.push({ protocol: 'https', hostname: process.env.MEDIA_HOST });

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  images: {
    remotePatterns,
    // Only needed while Strapi runs on this machine.
    dangerouslyAllowLocalIP: isLocal,
  },
  // Old WordPress URLs → new routes (see docs/SITEMAP.md).
  async redirects() {
    return [
      { source: '/career', destination: '/careers', permanent: true },
      { source: '/career/:path*', destination: '/careers', permanent: true },
      { source: '/contact.html', destination: '/contact', permanent: true },
      { source: '/home', destination: '/', permanent: true },
    ];
  },
  experimental: {
    serverActions: { bodySizeLimit: '5mb' },
  },
  turbopack: {
    rules: {
      '*.css': {
        loaders: ['@tailwindcss/turbopack'],
        as: '*.css',
      },
    },
  },
};

export default nextConfig;

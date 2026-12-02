import type { NextConfig } from 'next';

const adminHeaders = [
  { key: 'X-Frame-Options', value: 'DENY' },
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  { key: 'Referrer-Policy', value: 'same-origin' },
  { key: 'X-Robots-Tag', value: 'noindex, nofollow' },
  { key: 'Cache-Control', value: 'no-store' },
];

const config: NextConfig = {
  // Native / WASM packages stay outside the bundle.
  serverExternalPackages: ['@electric-sql/pglite', 'sharp', 'postgres'],
  poweredByHeader: false,
  // Hide the Next.js dev-tools button (bottom-left) — it overlapped the admin sidebar.
  devIndicators: false,
  agentRules: false,
  // proxy.ts runs on every request and buffers the body; the default 10 MB cut off PDF uploads
  // ("Request body exceeded 10MB … Failed to parse body as FormData"). PDFs may be up to 100 MB.
  experimental: { proxyClientMaxBodySize: '110mb' },
  // Server-rendered pages read the page templates and data.js at runtime.
  outputFileTracingIncludes: {
    '/[page]': ['./site-pages/**/*.html'],
    '/projects/[slug]': ['./public/assets/js/data.js'],
    '/projects/[slug]/[config]': ['./public/assets/js/data.js'],
    '/real-estate/[slug]': ['./public/assets/js/data.js'],
    '/real-estate/[slug]/[config]': ['./public/assets/js/data.js'],
    '/sitemap.xml': ['./public/assets/js/data.js'],
  },
  // The public site is plain HTML copied into public/ — serve "/" as index.html.
  async rewrites() {
    return { beforeFiles: [{ source: '/', destination: '/index.html' }] };
  },
  async headers() {
    return [
      // Public site files keep their names across deploys. Images are cached a week; CSS/JS are
      // re-checked on every visit (a quick "not modified" when unchanged), so updates show at once.
      { source: '/assets/img/:path*', headers: [{ key: 'Cache-Control', value: 'public, max-age=604800, stale-while-revalidate=2592000' }] },
      { source: '/assets/css/:path*', headers: [{ key: 'Cache-Control', value: 'public, no-cache' }] },
      { source: '/assets/js/:path*', headers: [{ key: 'Cache-Control', value: 'public, no-cache' }] },
      // …unless the page asked for a fingerprinted copy (?v=<content hash>, lib/seo/render.ts): that
      // exact file never changes, so it is kept for a year.
      { source: '/assets/:dir(css|js)/:path*', has: [{ type: 'query', key: 'v' }], headers: [{ key: 'Cache-Control', value: 'public, max-age=31536000, immutable' }] },
      { source: '/admin/:path*', headers: adminHeaders },
      { source: '/admin', headers: adminHeaders },
      { source: '/api/admin/:path*', headers: adminHeaders },
      { source: '/api/auth/:path*', headers: adminHeaders },
    ];
  },
};

export default config;

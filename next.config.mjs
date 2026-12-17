const isProd = process.env.NODE_ENV === 'production';

// the browser only ever talks to this site: the data host is private and called from the server
const csp = [
  "default-src 'self'",
  "script-src 'self' 'unsafe-inline'", // nonces would force every page dynamic and defeat ISR
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data:",
  "font-src 'self'",
  "connect-src 'self'",
  "frame-ancestors 'none'",
  "base-uri 'self'",
  "object-src 'none'",
  "form-action 'self'",
].join('; ');

const securityHeaders = [
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  { key: 'X-Frame-Options', value: 'DENY' },
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
  { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=(), interest-cohort=()' },
  { key: 'Cross-Origin-Opener-Policy', value: 'same-origin' },
  ...(isProd
    ? [
        { key: 'Strict-Transport-Security', value: 'max-age=63072000; includeSubDomains; preload' },
        { key: 'Content-Security-Policy', value: csp },
      ]
    : []),
];

// assistants that fetch for a user get the teaser route; search engines are not listed here
const AI_ASSISTANTS = '.*(ChatGPT-User|OAI-SearchBot|Claude-User|Claude-SearchBot|PerplexityBot|Perplexity-User|MistralAI-User|DuckAssistBot|[Mm]eta-[Ee]xternal[Ff]etcher|Amzn-User).*';

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  async rewrites() {
    return { beforeFiles: [{ source: '/problems/:slug', has: [{ type: 'header', key: 'user-agent', value: AI_ASSISTANTS }], destination: '/ai/:slug' }] };
  },
  async headers() {
    return [{ source: '/:path*', headers: securityHeaders }];
  },
};

export default nextConfig;

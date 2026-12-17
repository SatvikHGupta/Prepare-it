import { abs } from '@/lib/site';

const PRIVATE = ['/bookmarks', '/appearance', '/data/', '/api/'];
// training and scraping bots: blocked here and denied again in vercel.json
const BLOCKED = ['GPTBot', 'ClaudeBot', 'anthropic-ai', 'Claude-Web', 'CCBot', 'Google-Extended', 'Applebot-Extended', 'Bytespider', 'Amazonbot', 'meta-externalagent', 'cohere-ai', 'Diffbot', 'AI2Bot', 'MistralAI-Training', 'ExaBot', 'ExaSearchBot', 'AhrefsBot', 'SemrushBot', 'MJ12bot', 'DotBot', 'DataForSeoBot', 'BLEXBot', 'PetalBot'];

export default function robots() {
  return {
    rules: [
      { userAgent: '*', allow: '/', disallow: PRIVATE },
      { userAgent: BLOCKED, disallow: '/' },
    ],
    sitemap: abs('/sitemap.xml'),
  };
}

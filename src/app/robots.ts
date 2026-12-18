import { DEFAULT_URL } from '@/utils/generateMetaData';
import type { MetadataRoute } from 'next';

/* ---------------------------------------------------------------------------
 * /robots.txt, generated at build time (static export).
 * Search engines and AI assistants are allowed to read the whole site.
 * Do NOT also put a robots.txt in /public (it would clash with this file).
 * ------------------------------------------------------------------------- */

export const dynamic = 'force-static';

const ORIGIN = DEFAULT_URL.replace(/\/$/, '');

/* only the live domain is indexed; demo/staging builds (NEXT_PUBLIC_SITE_URL=https://demo...) block all crawlers */
const IS_LIVE = ORIGIN === 'https://activ8.asia';

export default function robots(): MetadataRoute.Robots {
  if (!IS_LIVE) return { rules: [{ userAgent: '*', disallow: '/' }] };

  return {
    rules: [
      {
        userAgent: ['Googlebot', 'Googlebot-Image', 'Bingbot', 'GPTBot', 'ChatGPT-User', 'OAI-SearchBot', 'ClaudeBot', 'PerplexityBot'],
        allow: '/',
      },
      { userAgent: '*', allow: '/', disallow: ['/cgi-bin/'] },
    ],
    sitemap: `${ORIGIN}/sitemap.xml`,
    host: ORIGIN,
  };
}

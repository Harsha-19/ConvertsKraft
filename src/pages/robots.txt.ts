import type { APIRoute } from 'astro';
import { buildSiteUrl } from '../lib/site';

export const GET: APIRoute = () => {
  const body = `User-agent: *\nAllow: /\n\nSitemap: ${buildSiteUrl('/sitemap.xml')}\n`;
  return new Response(body, {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
    },
  });
};

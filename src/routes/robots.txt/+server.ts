import { getContent } from '#lib/server/content.ts';
export const prerender = true;
export function GET() { const { preview, site } = getContent(); return new Response(preview ? 'User-agent: *\nDisallow: /\n' : `User-agent: *\nAllow: /\nSitemap: ${site.origin}/sitemap.xml\n`, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } }); }

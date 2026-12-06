import { getContent } from '#lib/server/content.ts';
export const prerender = true;
export function GET() {
  const { site, articles, categories, preview } = getContent();
  const urls = preview ? [] : ['/', ...(articles.some((a) => a.kind === 'wissen') ? ['/wissen/'] : []), ...(articles.some((a) => a.kind === 'projekte') ? ['/projekte/'] : []), '/ueber/', ...articles.map((a) => a.href), ...categories.filter((c) => articles.some((a) => a.category === c.id)).map((c) => `/themen/${c.id}/`)];
  return new Response(`<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls.map((p) => `<url><loc>${site.origin}${p}</loc></url>`).join('')}</urlset>`, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
}

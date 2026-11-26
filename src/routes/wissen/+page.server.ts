import { getContent } from '#lib/server/content.ts';
export function load() { const { articles } = getContent(); return { articles: articles.filter((a) => a.kind === 'wissen') }; }

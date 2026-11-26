import { getContent } from '#lib/server/content.ts';
export function load() { return { articles: getContent().articles.filter((a) => a.kind === 'projekte') }; }

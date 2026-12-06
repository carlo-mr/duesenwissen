import { getContent } from '#lib/server/content.ts';

export function load() {
  const { site, preview, categories, articles } = getContent();
  return { site, preview, categories, hasProjects: articles.some((a) => a.kind === 'projekte') };
}

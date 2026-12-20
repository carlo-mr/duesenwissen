import { getContent } from '#lib/server/content.ts';

export function load() {
  const { articles, categories, videos } = getContent();
  return { articles, categories, featured: articles.find((a) => a.id === 'skadis-stapel-petg-trennschicht') ?? articles[0], videos };
}

import { error } from '@sveltejs/kit';
import { getContent } from '#lib/server/content.ts';
import type { PageServerLoad } from './$types';
export const load: PageServerLoad = ({ params }) => {
  const { categories, articles } = getContent();
  const category = categories.find((c) => c.id === params.slug);
  if (!category) error(404, 'Dieses Thema wurde nicht gefunden.');
  return { category, articles: articles.filter((a) => a.category === category.id) };
};
export function entries() { const { categories, articles } = getContent(); return categories.filter((c) => articles.some((a) => a.category === c.id)).map((c) => ({ slug: c.id })); }

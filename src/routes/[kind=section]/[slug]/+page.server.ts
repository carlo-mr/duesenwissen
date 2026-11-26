import { error } from '@sveltejs/kit';
import { getContent } from '#lib/server/content.ts';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = ({ params }) => {
  const { articles, categories, videos } = getContent();
  const article = articles.find((a) => a.kind === params.kind && a.slug === params.slug);
  if (!article) error(404, 'Dieser Artikel wurde nicht gefunden.');
  return { article, category: categories.find((c) => c.id === article.category)!, videos: videos.filter((v) => article.videoIds.includes(v.id)), related: articles.filter((a) => article.related.includes(a.id)) };
};

export function entries() { return getContent().articles.map((a) => ({ kind: a.kind, slug: a.slug })); }

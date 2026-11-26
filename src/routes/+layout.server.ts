import { getContent } from '#lib/server/content.ts';

export function load() {
  const { site, preview, categories } = getContent();
  return { site, preview, categories };
}

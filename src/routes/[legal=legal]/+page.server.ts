import { getContent, readLegalContent } from '#lib/server/content.ts';
import type { PageServerLoad } from './$types';
export const trailingSlash = 'never';
export const load: PageServerLoad = ({ params }) => {
  const title = params.legal === 'impressum.html' ? 'Impressum' : 'Datenschutz';
  const data = getContent();
  const name = params.legal === 'impressum.html' ? 'impressum' : 'datenschutz';
  return { title, path: `/${params.legal}`, ...readLegalContent(name, { preview: data.preview, legalReady: data.site.legalReady }) };
};
export function entries() { return [{ legal: 'impressum.html' }, { legal: 'datenschutz.html' }]; }

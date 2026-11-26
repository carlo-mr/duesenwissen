import fs from 'node:fs';
import { getContent, renderMarkdown } from '#lib/server/content.ts';
import type { PageServerLoad } from './$types';
export const trailingSlash = 'never';
export const load: PageServerLoad = ({ params }) => {
  const title = params.legal === 'impressum.html' ? 'Impressum' : 'Datenschutz';
  const file = `content/legal/${params.legal.replace('.html', '.md')}`;
  const ready = getContent().site.legalReady && fs.existsSync(file);
  return { title, path: `/${params.legal}`, ready, html: ready ? renderMarkdown(fs.readFileSync(file, 'utf8')).html : '' };
};
export function entries() { return [{ legal: 'impressum.html' }, { legal: 'datenschutz.html' }]; }

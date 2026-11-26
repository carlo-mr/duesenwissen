import fs from 'node:fs';
import path from 'node:path';
import { createHash } from 'node:crypto';
import matter from 'gray-matter';
import { marked } from 'marked';
import sanitizeHtml from 'sanitize-html';
import { z } from 'zod';

const slug = z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/);
const publicUrl = z.string().url().refine((s) => new URL(s).protocol === 'https:');
const sourceSchema = z.object({ title: z.string().min(1), url: publicUrl });
export const articleSchema = z.object({
  id: slug, slug, kind: z.enum(['wissen', 'projekte']), title: z.string().min(12),
  description: z.string().min(30).max(240), answer: z.string().min(30),
  category: slug, tags: z.array(slug).min(1), videoIds: z.array(z.string()).min(1),
  related: z.array(slug).default([]), state: z.enum(['draft', 'approved']),
  image: z.string().regex(/^\/media\/[a-z0-9.-]+$/), imageAlt: z.string().min(10),
  imageCaption: z.string(), readingMinutes: z.number().int().min(1),
  context: z.array(z.object({ label: z.string(), value: z.string() })),
  sources: z.array(sourceSchema).min(1),
  publishedAt: z.string().date().nullable().default(null),
  updatedAt: z.string().date().nullable().default(null)
}).strict();
export type ArticleMeta = z.infer<typeof articleSchema>;
export type Article = ArticleMeta & { body: string; html: string; headings: { id: string; text: string }[]; href: string };
export const videoSchema = z.object({
  id: z.string(), title: z.string(), url: publicUrl.nullable(), format: z.string(),
  publishedAt: z.string().date().nullable(), publicConfirmed: z.boolean()
}).refine((v) => !v.publicConfirmed || (!!v.url && !!v.publishedAt), 'Öffentliches Video braucht URL und Datum');
export type Video = z.infer<typeof videoSchema>;
const taxonomySchema = z.array(z.object({ id: slug, title: z.string(), description: z.string() }));
const siteSchema = z.object({ name: z.string(), origin: publicUrl, youtube: publicUrl, instagram: publicUrl, description: z.string(), legalReady: z.boolean() });
const json = (root: string, file: string) => JSON.parse(fs.readFileSync(path.join(root, file), 'utf8'));

export function renderMarkdown(body: string) {
  const headings: { id: string; text: string }[] = [];
  const renderer = new marked.Renderer();
  renderer.heading = function ({ tokens, depth }) {
    const inner = this.parser.parseInline(tokens);
    const text = sanitizeHtml(inner, { allowedTags: [], allowedAttributes: {} });
    const id = text.toLowerCase().replace(/ä/g, 'ae').replace(/ö/g, 'oe').replace(/ü/g, 'ue').replace(/ß/g, 'ss').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
    if (headings.some((h) => h.id === id)) throw new Error(`Doppelte Abschnittsüberschrift: ${text}`);
    headings.push({ id, text });
    return `<h${depth} id="${id}">${inner}</h${depth}>`;
  };
  const html = sanitizeHtml(marked.parse(body, { renderer, async: false }) as string, {
    allowedTags: ['h2','h3','h4','p','a','ul','ol','li','strong','em','blockquote','table','thead','tbody','tr','th','td','code','pre','hr','br'],
    allowedAttributes: { a: ['href','title'], h2: ['id'], h3: ['id'], h4: ['id'] },
    allowedSchemes: ['https'], allowProtocolRelative: false
  });
  return { html, headings };
}

export function loadContent(root = process.cwd()) {
  const site = siteSchema.parse(json(root, 'content/site.json'));
  const categories = taxonomySchema.parse(json(root, 'content/taxonomy.json'));
  const videos = z.array(videoSchema).parse(json(root, 'content/videos.json'));
  const articles: Article[] = fs.readdirSync(path.join(root, 'content/articles')).filter((s) => s.endsWith('.md')).sort().map((file) => {
    const raw = fs.readFileSync(path.join(root, 'content/articles', file), 'utf8');
    if (!/^---\r?\n/.test(raw)) throw new Error(`Nur YAML-Frontmatter ist erlaubt: ${file}`);
    const parsed = matter(raw);
    const data = articleSchema.parse(parsed.data);
    if (!parsed.content.trim()) throw new Error(`Leerer Artikel: ${file}`);
    return { ...data, body: parsed.content, ...renderMarkdown(parsed.content), href: `/${data.kind}/${data.slug}/` };
  });
  const unique = (items: string[], name: string) => { if (new Set(items).size !== items.length) throw new Error(`Doppelte ${name}`); };
  unique(articles.map((a) => a.id), 'Artikel-ID'); unique(articles.map((a) => a.slug), 'Artikel-URL');
  unique(categories.map((a) => a.id), 'Kategorie'); unique(videos.map((a) => a.id), 'Video-ID');
  for (const a of articles) {
    if (!categories.some((c) => c.id === a.category)) throw new Error(`Unbekannte Kategorie: ${a.category}`);
    for (const id of a.videoIds) if (!videos.some((v) => v.id === id)) throw new Error(`Unbekanntes Video: ${id}`);
    for (const id of a.related) if (!articles.some((r) => r.id === id)) throw new Error(`Unbekannter Artikel: ${id}`);
    if (!fs.existsSync(path.join(root, 'static', a.image))) throw new Error(`Bild fehlt: ${a.image}`);
  }
  return { site, categories, videos, articles };
}

export function isPreview() {
  return process.env.NODE_ENV === 'development' || process.env.DW_PREVIEW === '1';
}

export function getContent() {
  const all = loadContent();
  const preview = isPreview();
  const articles = preview ? all.articles : all.articles.filter((a) => a.state === 'approved');
  return { ...all, preview, articles, categories: all.categories.filter((c) => articles.some((a) => a.category === c.id)) };
}

export function packageHash(root = process.cwd()) {
  const hash = createHash('sha256');
  const collect = (relative: string): string[] => {
    const abs = path.join(root, relative);
    if (!fs.existsSync(abs)) return [];
    return fs.statSync(abs).isDirectory() ? fs.readdirSync(abs).sort().flatMap((n) => collect(path.join(relative, n))) : [relative];
  };
  const files = ['content','src','static','vite.config.ts','package.json','package-lock.json','editorial/source-snapshots.json'].flatMap(collect).sort();
  for (const file of files) hash.update(file).update('\0').update(fs.readFileSync(path.join(root, file))).update('\0');
  return hash.digest('hex');
}

export function releaseErrors(root = process.cwd()): string[] {
  const data = loadContent(root);
  const errors: string[] = [];
  const published = data.articles.filter((a) => a.state === 'approved');
  if (!published.length) errors.push('Noch kein Artikel fachlich freigegeben.');
  if (!data.site.legalReady) errors.push('Impressum und Datenschutz sind noch nicht für die Veröffentlichung bestätigt.');
  for (const name of ['impressum', 'datenschutz']) if (!fs.existsSync(path.join(root, `content/legal/${name}.md`))) errors.push(`Freigegebener Rechtstext fehlt: ${name}.`);
  for (const a of published) {
    if (!a.publishedAt) errors.push(`${a.id}: Veröffentlichungsdatum fehlt.`);
    for (const id of a.related) if (!published.some((r) => r.id === id)) errors.push(`${a.id}: Link auf nicht freigegebenen Artikel ${id}.`);
    if (!a.videoIds.some((id) => data.videos.find((v) => v.id === id)?.publicConfirmed)) errors.push(`${a.id}: Kein bestätigtes öffentliches Video.`);
  }
  const file = path.join(root, 'editorial/release.json');
  if (!fs.existsSync(file)) errors.push('Fachliche Paketfreigabe fehlt.');
  else {
    const approval = z.object({ packageHash: z.string(), approvedBy: z.string().min(1), approvedAt: z.string().min(1), publicationRequested: z.literal(true) }).safeParse(json(root, 'editorial/release.json'));
    if (!approval.success) errors.push('Paketfreigabe ist unvollständig.');
    else if (approval.data.packageHash !== packageHash(root)) errors.push('Paket wurde seit der Freigabe geändert.');
  }
  return errors;
}

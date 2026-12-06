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
const siteSchema = z.object({ name: z.string(), origin: publicUrl, youtube: publicUrl, instagram: publicUrl, description: z.string(), legalReady: z.boolean(), amazonAffiliate: publicUrl.nullable().default(null) });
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
    allowedSchemes: ['https','mailto','tel'], allowProtocolRelative: false
  });
  return { html, headings };
}

export function readLegalContent(name: 'impressum' | 'datenschutz', options: { preview: boolean; legalReady: boolean }, root = process.cwd()) {
  const file = path.join(root, 'content/legal', `${name}.md`);
  const body = fs.existsSync(file) ? fs.readFileSync(file, 'utf8') : '';
  const ready = options.legalReady && !!body.trim();
  const draft = options.preview && !ready && !!body.trim();
  return { ready, draft, html: ready || draft ? renderMarkdown(body).html : '' };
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

const approvalSchema = z.object({
  packageHash: z.string().regex(/^[a-f0-9]{64}$/), approvedBy: z.string().min(1),
  approvedAt: z.string().min(1), publicationRequested: z.literal(true),
  legalReviewed: z.boolean().default(false), approvedArticleIds: z.array(slug).default([])
});

function readApproval(root: string) {
  if (!fs.existsSync(path.join(root, 'editorial/release.json'))) return null;
  try { const result = approvalSchema.safeParse(json(root, 'editorial/release.json')); return result.success ? result.data : null; }
  catch { return null; }
}

export function candidateArticleIds(root = process.cwd()): string[] {
  return z.object({ articleIds: z.array(slug).min(1) }).parse(json(root, 'content/release-candidate.json')).articleIds;
}

function approvedPackage(root: string) {
  const approval = readApproval(root);
  return approval?.packageHash === packageHash(root) ? approval : null;
}

export function getContent() {
  const all = loadContent();
  const candidate = process.env.DW_CANDIDATE === '1';
  const approval = approvedPackage(process.cwd());
  const ids = candidate ? candidateArticleIds() : approval?.approvedArticleIds ?? [];
  const articles = isPreview() && !candidate ? all.articles : all.articles.filter((a) => candidate ? ids.includes(a.id) : a.state === 'approved' || ids.includes(a.id));
  const site = { ...all.site, legalReady: all.site.legalReady || candidate || !!approval?.legalReviewed };
  return { ...all, site, preview: isPreview() || candidate, articles, categories: all.categories.filter((c) => articles.some((a) => a.category === c.id)) };
}

export function packageHash(root = process.cwd()) {
  const hash = createHash('sha256');
  const collect = (relative: string): string[] => {
    const abs = path.join(root, relative);
    if (!fs.existsSync(abs)) return [];
    return fs.statSync(abs).isDirectory() ? fs.readdirSync(abs).sort().flatMap((n) => collect(path.join(relative, n))) : [relative];
  };
  const files = ['content','src','static','scripts','tests','.github/workflows','.gitattributes','vite.config.ts','package.json','package-lock.json','editorial/source-snapshots.json'].flatMap(collect).sort();
  for (const file of files) hash.update(file.split(path.sep).join('/')).update('\0').update(fs.readFileSync(path.join(root, file))).update('\0');
  return hash.digest('hex');
}

function publicContentErrors(root: string, data: ReturnType<typeof loadContent>, ids: string[]): string[] {
  const errors: string[] = [];
  for (const id of ids) if (!data.articles.some((a) => a.id === id)) errors.push(`Unbekannter freizugebender Artikel: ${id}.`);
  if (new Set(ids).size !== ids.length) errors.push('Doppelte Artikel in der Veröffentlichungsauswahl.');
  const published = data.articles.filter((a) => ids.includes(a.id));
  if (!published.length) errors.push('Noch kein Artikel fachlich freigegeben.');
  for (const name of ['impressum', 'datenschutz']) {
    const file = path.join(root, `content/legal/${name}.md`);
    if (!fs.existsSync(file) || !fs.readFileSync(file, 'utf8').trim()) errors.push(`Rechtstext fehlt oder ist leer: ${name}.`);
  }
  for (const a of published) {
    if (!a.publishedAt) errors.push(`${a.id}: Veröffentlichungsdatum fehlt.`);
    for (const id of a.related) if (!published.some((r) => r.id === id)) errors.push(`${a.id}: Link auf nicht freigegebenen Artikel ${id}.`);
    if (!a.videoIds.some((id) => data.videos.find((v) => v.id === id)?.publicConfirmed)) errors.push(`${a.id}: Kein bestätigtes öffentliches Video.`);
  }
  return errors;
}

export function candidateErrors(root = process.cwd()): string[] {
  return publicContentErrors(root, loadContent(root), candidateArticleIds(root));
}

export function releaseErrors(root = process.cwd()): string[] {
  const data = loadContent(root);
  const approval = readApproval(root);
  const valid = approvedPackage(root);
  const ids = [...new Set([...data.articles.filter((a) => a.state === 'approved').map((a) => a.id), ...(valid?.approvedArticleIds ?? [])])];
  const errors = publicContentErrors(root, data, ids);
  if (!data.site.legalReady && !valid?.legalReviewed) errors.push('Impressum und Datenschutz sind noch nicht für die Veröffentlichung bestätigt.');
  if (!fs.existsSync(path.join(root, 'editorial/release.json'))) errors.push('Fachliche Paketfreigabe fehlt.');
  else if (!approval) errors.push('Paketfreigabe ist unvollständig.');
  else if (!valid) errors.push('Paket wurde seit der Freigabe geändert.');
  return errors;
}

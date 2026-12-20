import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { loadContent, renderMarkdown, readLegalContent, packageHash, releaseErrors, candidateErrors, candidateArticleIds } from '../src/lib/server/content.ts';

function fixture() {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'duesenwissen-content-'));
  for (const name of ['content', 'static']) fs.cpSync(name, path.join(root, name), { recursive: true });
  return { root, cleanup: () => fs.rmSync(root, { recursive: true, force: true }) };
}

test('pilot articles keep stable production identities', () => {
  const data = loadContent();
  assert.ok(data.articles.length >= 3);
  assert.equal(data.articles.find((a) => a.id === 'petg-kontaktschicht')!.videoIds[0], 'I-120');
  assert.equal(data.videos.find((v) => v.id === 'I-120')!.url, 'https://www.youtube.com/watch?v=uNBXTJQTe3s');
});

test('HTML and external image injection are stripped from Markdown', () => {
  const { html } = renderMarkdown('## Test\n\n<script>alert(1)</script><img src="https://tracker.invalid/pixel" onerror="alert(1)"><p onclick="bad()">Hallo</p>\n\n[Link](javascript:alert)');
  assert.ok(!/script|<img|onclick|onerror|javascript:/i.test(html));
  assert.ok(html.includes('Hallo'));
});

test('headings get readable stable anchors and duplicate anchors are rejected', () => {
  assert.equal(renderMarkdown('## Warum der Abfall sinkt').headings[0].id, 'warum-der-abfall-sinkt');
  assert.throws(() => renderMarkdown('## Gleich\n\n## Gleich'), /Doppelte/);
});

test('legal drafts are visible only in preview until approved, with working contact links', () => {
  const { root, cleanup } = fixture();
  try {
    fs.mkdirSync(path.join(root, 'content/legal'), { recursive: true });
    fs.writeFileSync(path.join(root, 'content/legal/impressum.md'), '## Kontakt\n\n[Kontakt](mailto:kontakt@example.org)\n\n[Telefon](tel:+4969123456)');
    const preview = readLegalContent('impressum', { preview: true, legalReady: false }, root);
    assert.equal(preview.draft, true);
    assert.equal(preview.ready, false);
    assert.ok(preview.html.includes('href="mailto:kontakt@example.org"'));
    assert.ok(preview.html.includes('href="tel:+4969123456"'));
    assert.deepEqual(readLegalContent('impressum', { preview: false, legalReady: false }, root), { ready: false, draft: false, html: '' });
    const approved = readLegalContent('impressum', { preview: false, legalReady: true }, root);
    assert.equal(approved.ready, true);
    assert.equal(approved.draft, false);
    assert.ok(approved.html.includes('mailto:kontakt@example.org'));
    assert.ok(approved.html.includes('href="tel:+4969123456"'));
    fs.rmSync(path.join(root, 'content/legal/datenschutz.md'), { force: true });
    assert.deepEqual(readLegalContent('datenschutz', { preview: true, legalReady: true }, root), { ready: false, draft: false, html: '' });
  } finally { cleanup(); }
});

test('duplicate URLs and unknown cross-links fail validation', () => {
  const { root, cleanup } = fixture();
  try {
    const file = path.join(root, 'content/articles/lithophane-lampe.md');
    const original = fs.readFileSync(file, 'utf8');
    fs.writeFileSync(file, original.replace('slug: lithophane-lampe-drucken', 'slug: farbwechsel-abfall-kopien'));
    assert.throws(() => loadContent(root), /Doppelte Artikel-URL/);
    fs.writeFileSync(file, original.replace('related: []', 'related: [unbekannt]'));
    assert.throws(() => loadContent(root), /Unbekannter Artikel/);
  } finally { cleanup(); }
});

test('frontmatter cannot switch to an executable language', () => {
  const { root, cleanup } = fixture();
  try {
    const file = path.join(root, 'content/articles/lithophane-lampe.md');
    fs.writeFileSync(file, fs.readFileSync(file, 'utf8').replace(/^---\n/, '---js\n'));
    assert.throws(() => loadContent(root), /Nur YAML-Frontmatter/);
  } finally { cleanup(); }
});

test('release is blocked without human approval and legal content', () => {
  const { root, cleanup } = fixture();
  try {
    fs.rmSync(path.join(root, 'content/legal'), { recursive: true, force: true });
    const errors = releaseErrors(root);
    assert.ok(errors.some((e) => e.includes('kein Artikel')));
    assert.ok(errors.some((e) => e.includes('Paketfreigabe fehlt')));
    assert.ok(errors.some((e) => e.includes('Rechtstext fehlt')));
  } finally { cleanup(); }
});

test('an old approval cannot release a changed package', () => {
  const { root, cleanup } = fixture();
  try {
    fs.mkdirSync(path.join(root, 'editorial'));
    const hash = packageHash(root);
    fs.writeFileSync(path.join(root, 'editorial/release.json'), JSON.stringify({ packageHash: hash, approvedBy: 'TEST FIXTURE', approvedAt: '2026-11-26', publicationRequested: true }));
    assert.ok(!releaseErrors(root).some((e) => e.includes('seit der Freigabe')));
    fs.appendFileSync(path.join(root, 'content/articles/farbwechsel-abfall.md'), '\nEine nachträgliche Änderung.\n');
    assert.ok(releaseErrors(root).some((e) => e.includes('seit der Freigabe')));
  } finally { cleanup(); }
});

test('approved articles cannot link to drafts or claim an unpublished video', () => {
  const { root, cleanup } = fixture();
  try {
    const file = path.join(root, 'content/articles/petg-kontaktschicht.md');
    fs.writeFileSync(file, fs.readFileSync(file, 'utf8').replace('state: draft', 'state: approved'));
    const videos = JSON.parse(fs.readFileSync(path.join(root, 'content/videos.json'), 'utf8'));
    Object.assign(videos.find((v: { id: string }) => v.id === 'I-120'), { url: null, publishedAt: null, publicConfirmed: false });
    fs.writeFileSync(path.join(root, 'content/videos.json'), JSON.stringify(videos));
    const errors = releaseErrors(root);
    assert.ok(errors.some((e) => e.includes('nicht freigegebenen Artikel')));
    assert.ok(errors.some((e) => e.includes('Kein bestätigtes öffentliches Video')));
  } finally { cleanup(); }
});

test('manual package approval releases only the reviewed article selection', () => {
  const { root, cleanup } = fixture();
  try {
    // Eigener Testartikel mit unbestätigtem Video, unabhängig vom echten Veröffentlichungsstand
    const draft = fs.readFileSync(path.join(root, 'content/articles/filament-refill.md'), 'utf8')
      .replace('id: filament-refill', 'id: test-ohne-video').replace('slug: filament-refill-auf-spule-setzen', 'slug: test-ohne-video').replace('videoIds: [I-114]', 'videoIds: [I-TEST]');
    fs.writeFileSync(path.join(root, 'content/articles/test-ohne-video.md'), draft);
    const videos = JSON.parse(fs.readFileSync(path.join(root, 'content/videos.json'), 'utf8'));
    videos.push({ id: 'I-TEST', title: 'Testvideo', url: null, format: 'Short', publishedAt: null, publicConfirmed: false });
    fs.writeFileSync(path.join(root, 'content/videos.json'), JSON.stringify(videos));
    assert.deepEqual(candidateErrors(root), []);
    fs.mkdirSync(path.join(root, 'editorial'));
    const approval = { packageHash: packageHash(root), approvedBy: 'TEST FIXTURE', approvedAt: '2026-12-06', publicationRequested: true, legalReviewed: true, approvedArticleIds: candidateArticleIds(root) };
    fs.writeFileSync(path.join(root, 'editorial/release.json'), JSON.stringify(approval));
    assert.deepEqual(releaseErrors(root), []);
    approval.legalReviewed = false;
    fs.writeFileSync(path.join(root, 'editorial/release.json'), JSON.stringify(approval));
    assert.ok(releaseErrors(root).some((e) => e.includes('Rechtstexte') || e.includes('Datenschutz')));
    approval.legalReviewed = true;
    approval.approvedArticleIds.push('test-ohne-video');
    fs.writeFileSync(path.join(root, 'editorial/release.json'), JSON.stringify(approval));
    assert.ok(releaseErrors(root).some((e) => e.includes('Kein bestätigtes öffentliches Video')));
  } finally { cleanup(); }
});

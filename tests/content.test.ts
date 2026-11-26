import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { loadContent, renderMarkdown, packageHash, releaseErrors } from '../src/lib/server/content.ts';

function fixture() {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'duesenwissen-content-'));
  for (const name of ['content', 'static']) fs.cpSync(name, path.join(root, name), { recursive: true });
  return { root, cleanup: () => fs.rmSync(root, { recursive: true, force: true }) };
}

test('all pilots are drafts and refer to real production identities', () => {
  const data = loadContent();
  assert.equal(data.articles.length, 3);
  assert.ok(data.articles.every((a) => a.state === 'draft'));
  assert.equal(data.articles.find((a) => a.id === 'petg-kontaktschicht')!.videoIds[0], 'I-120');
  assert.equal(data.videos.find((v) => v.id === 'I-120')!.url, null);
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
  const errors = releaseErrors();
  assert.ok(errors.some((e) => e.includes('kein Artikel')));
  assert.ok(errors.some((e) => e.includes('Paketfreigabe fehlt')));
  assert.ok(errors.some((e) => e.includes('Rechtstext fehlt')));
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
    const errors = releaseErrors(root);
    assert.ok(errors.some((e) => e.includes('nicht freigegebenen Artikel')));
    assert.ok(errors.some((e) => e.includes('Kein bestätigtes öffentliches Video')));
  } finally { cleanup(); }
});

import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import { loadContent } from '../src/lib/server/content.ts';

const id = process.argv[2];
if (!id || !/^I-\d{3,}$/.test(id)) throw new Error('Produktions-ID nötig, z. B. npm run intake -- I-029');
const decisions = JSON.parse(fs.readFileSync('editorial/decisions.json', 'utf8')) as { sourceId: string; action: string; articleId: string; reason: string }[];
const decision = decisions.find((d) => d.sourceId === id);
const result = spawnSync('python3', ['scripts/read-production.py', id, ...(decision?.action === 'skip' ? ['--metadata-only'] : [])], { encoding: 'utf8', timeout: 20000, killSignal: 'SIGKILL' });
if (result.error) throw new Error('Produktionsquelle antwortet nicht rechtzeitig. Volume-Verfügbarkeit prüfen; bestehende Artikel bleiben unverändert.');
if (result.status !== 0) throw new Error(result.stderr || result.stdout);
const inventory = JSON.parse(result.stdout);
const { articles } = loadContent();
const direct = articles.filter((a) => a.videoIds.includes(id));
const words = new Set((inventory.production.titel as string).toLowerCase().match(/[\p{L}]{4,}/gu) ?? []);
const candidates = articles.map((a) => ({ id: a.id, title: a.title, href: a.href, score: [a.title, ...a.tags, a.description].join(' ').toLowerCase().split(/[^\p{L}]+/u).filter((w) => words.has(w)).length })).filter((a) => a.score > 0).sort((a, b) => b.score - a.score);
const teaser = /teaser/i.test(inventory.production.titel + ' ' + inventory.production.ordner);
const ready = ['fertig', 'veroeffentlicht', 'geprueft'].includes(inventory.production.status);
const action = decision?.action ?? (teaser ? 'skip' : direct.length || candidates.length ? 'update-or-skip' : 'create-or-skip');
const report = { ...inventory, proposal: action, blocked: action !== 'skip' && (!inventory.sourceAvailable || !ready), reason: decision?.reason ?? (teaser ? 'Teaser: kein eigener Wissensartikel vorgeschlagen.' : direct.length ? 'Bereits als Quelle zugeordnet: vorhandenen Artikel prüfen, nicht duplizieren.' : 'Suchkandidaten inhaltlich prüfen. Worttreffer sind noch kein Redundanzurteil.'), matchingArticles: decision ? [decision.articleId] : direct.map((a) => a.id), candidates, next: 'Website-Rollenanweisung lesen; Endfassung und neue Aussagen fachlich prüfen. Kein automatischer Artikel oder Upload.' };
fs.mkdirSync('.local/intake', { recursive: true });
const file = `.local/intake/${id}.json`;
const value = JSON.stringify(report, null, 2) + '\n';
const unchanged = fs.existsSync(file) && fs.readFileSync(file, 'utf8') === value;
if (!unchanged) fs.writeFileSync(file, value);
if (inventory.sourceAvailable) {
  const snapshotFile = 'editorial/source-snapshots.json';
  const snapshots = fs.existsSync(snapshotFile) ? JSON.parse(fs.readFileSync(snapshotFile, 'utf8')) : {};
  snapshots[id] = inventory.files.map((f: { file: string; sha256: string }) => ({ name: f.file.split('/').at(-1), sha256: f.sha256 }));
  const snapshot = JSON.stringify(Object.fromEntries(Object.entries(snapshots).sort()), null, 2) + '\n';
  if (!fs.existsSync(snapshotFile) || fs.readFileSync(snapshotFile, 'utf8') !== snapshot) fs.writeFileSync(snapshotFile, snapshot);
}
console.log(`${id}: ${action}${report.blocked ? ' · Quellen/Produktionsstand noch zu prüfen' : ''}${unchanged ? ' · unverändert' : ''}\nBericht: ${file}`);

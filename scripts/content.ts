import { loadContent, packageHash, releaseErrors } from '../src/lib/server/content.ts';
import fs from 'node:fs';

const command = process.argv[2];
const data = loadContent();
if (command === 'check') {
  console.log(`${data.articles.length} Artikel, ${data.videos.length} Videoquellen: Struktur und Referenzen gültig.`);
} else if (command === 'release') {
  const errors = releaseErrors();
  if (errors.length) { console.error(`Veröffentlichungsbuild gesperrt:\n${errors.map((e) => `- ${e}`).join('\n')}`); process.exitCode = 1; }
  else console.log('Paketfreigabe passt zum Inhalt. Statischer Build darf starten. Kein Upload.');
} else if (command === 'review') {
  fs.mkdirSync('.local/reviews', { recursive: true });
  const report = {
    packageHash: packageHash(), state: 'pending', tracking: 'disabled',
    articles: data.articles.map((a) => ({ id: a.id, title: a.title, href: a.href, state: a.state, sourceVideos: a.videoIds, sources: a.sources })),
    releaseBlockers: releaseErrors()
  };
  fs.writeFileSync('.local/reviews/current.json', JSON.stringify(report, null, 2) + '\n');
  console.log('Reviewpaket: .local/reviews/current.json (keine Freigabe erteilt)');
} else { console.error('Erwartet: check, review oder release'); process.exitCode = 1; }

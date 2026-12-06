import { loadContent, packageHash, releaseErrors, candidateErrors, candidateArticleIds } from '../src/lib/server/content.ts';
import fs from 'node:fs';

const command = process.argv[2];
const data = loadContent();
if (command === 'check') {
  console.log(`${data.articles.length} Artikel, ${data.videos.length} Videoquellen: Struktur und Referenzen gültig.`);
} else if (command === 'release' || command === 'candidate') {
  const errors = command === 'candidate' ? candidateErrors() : releaseErrors();
  if (errors.length) { console.error(`Veröffentlichungsbuild gesperrt:\n${errors.map((e) => `- ${e}`).join('\n')}`); process.exitCode = 1; }
  else console.log(command === 'candidate' ? 'Freigabestand ist technisch vollständig. Lokaler Prüfbuild; keine Freigabe und kein Upload.' : 'Paketfreigabe passt zum Inhalt. Statischer Build darf starten. Kein Upload.');
} else if (command === 'review') {
  fs.mkdirSync('.local/reviews', { recursive: true });
  const report = {
    packageHash: packageHash(), state: 'pending', tracking: 'disabled',
    candidateArticleIds: candidateArticleIds(), candidateErrors: candidateErrors(),
    articles: data.articles.map((a) => ({ id: a.id, title: a.title, href: a.href, state: a.state, sourceVideos: a.videoIds, sources: a.sources })),
    releaseBlockers: releaseErrors()
  };
  fs.writeFileSync('.local/reviews/current.json', JSON.stringify(report, null, 2) + '\n');
  fs.writeFileSync('RELEASE-HASH.txt', report.packageHash + '\n');
  console.log('Reviewpaket: .local/reviews/current.json (keine Freigabe erteilt)');
  console.log(`Paket-Hash: ${report.packageHash}`);
  console.log(`Zur Freigabe vorgesehen: ${report.candidateArticleIds.join(', ')}`);
} else { console.error('Erwartet: check, review oder release'); process.exitCode = 1; }

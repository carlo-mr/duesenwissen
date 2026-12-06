import fs from 'node:fs';
import { candidateArticleIds, candidateErrors, packageHash } from '../src/lib/server/content.ts';

// A real approval is created only by the user's explicit manual GitHub workflow run.
if (process.env.GITHUB_ACTIONS !== 'true' || process.env.GITHUB_EVENT_NAME !== 'workflow_dispatch') throw new Error('Freigabe nur durch manuell gestarteten GitHub-Workflow.');
if (process.env.GITHUB_REF !== 'refs/heads/main') throw new Error('Veröffentlichung nur vom Branch main.');
if (process.env.CONTENT_REVIEWED !== 'true' || process.env.LEGAL_REVIEWED !== 'true') throw new Error('Artikel und Rechtstexte müssen ausdrücklich bestätigt werden.');
if (!process.env.GITHUB_ACTOR) throw new Error('GitHub-Akteur fehlt.');
const errors = candidateErrors();
if (errors.length) throw new Error(errors.join('\n'));
fs.mkdirSync('editorial', { recursive: true });
fs.writeFileSync('editorial/release.json', JSON.stringify({
  packageHash: packageHash(), approvedCommit: process.env.GITHUB_SHA, approvedBy: process.env.GITHUB_ACTOR,
  approvedAt: new Date().toISOString(), publicationRequested: true,
  legalReviewed: true, approvedArticleIds: candidateArticleIds()
}, null, 2) + '\n');
console.log(`Manuelle Freigabe für main (${process.env.GITHUB_SHA}) erfasst. Der Build prüft den Paket-Hash intern.`);

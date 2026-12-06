import fs from 'node:fs';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { packageHash, candidateArticleIds, releaseErrors } from '../src/lib/server/content.ts';

// Isolated synthetic approval: never creates an approval in the real checkout.
const project = process.cwd();
const root = path.join(project, '.local/release-build-test');
fs.rmSync(root, { recursive: true, force: true });
fs.mkdirSync(root, { recursive: true });
for (const name of ['content','src','static','scripts','tests','editorial','.github','package.json','package-lock.json','vite.config.ts','tsconfig.json','.nvmrc','.gitattributes']) {
  const source = path.join(project, name);
  fs.cpSync(source, path.join(root, name), { recursive: true, filter: (p) => !p.endsWith('/release.json') });
}
if (!fs.existsSync(path.join(root, 'node_modules'))) fs.symlinkSync(path.join(project, 'node_modules'), path.join(root, 'node_modules'), 'dir');
fs.writeFileSync(path.join(root, 'editorial/release.json'), JSON.stringify({
  packageHash: packageHash(root), approvedBy: 'TEST FIXTURE — NOT USER APPROVAL', approvedAt: '2026-12-06T00:00:00Z',
  publicationRequested: true, legalReviewed: true, approvedArticleIds: candidateArticleIds(root)
}));
const errors = releaseErrors(root);
if (errors.length) throw new Error(errors.join('\n'));
for (const args of [['run','build'], ['run','verify:release']]) {
  const result = spawnSync('npm', args, { cwd: root, env: { ...process.env, DW_PREVIEW: '0', DW_CANDIDATE: '0', NODE_ENV: 'production' }, stdio: 'inherit' });
  if (result.status !== 0) process.exit(result.status ?? 1);
}
console.log('Public build and draft exclusion verified in isolated fixture. No real approval or deployment.');

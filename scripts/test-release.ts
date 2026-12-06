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
const approvalFile = path.join(root, 'editorial/release.json');
const dispatchEnv: NodeJS.ProcessEnv = {
  ...process.env, GITHUB_ACTIONS: 'true', GITHUB_EVENT_NAME: 'workflow_dispatch',
  GITHUB_REF: 'refs/heads/main', GITHUB_SHA: '0'.repeat(40),
  GITHUB_ACTOR: 'TEST FIXTURE — NOT USER APPROVAL', CONTENT_REVIEWED: 'true', LEGAL_REVIEWED: 'true'
};
delete dispatchEnv.APPROVED_PACKAGE_HASH;
for (const overrides of [{ LEGAL_REVIEWED: 'false' }, { CONTENT_REVIEWED: 'false' }, { GITHUB_REF: 'refs/heads/other' }, { GITHUB_EVENT_NAME: 'push' }]) {
  const result = spawnSync(process.execPath, ['--import', 'tsx', 'scripts/approve-dispatch.ts'], {
    cwd: root, env: { ...dispatchEnv, ...overrides }, encoding: 'utf8'
  });
  if (result.status === 0 || fs.existsSync(approvalFile)) throw new Error('Unbestätigter oder falscher Workflow darf keine Freigabe erstellen.');
}
const dispatch = spawnSync(process.execPath, ['--import', 'tsx', 'scripts/approve-dispatch.ts'], {
  cwd: root, env: dispatchEnv, stdio: 'inherit'
});
if (dispatch.status !== 0) process.exit(dispatch.status ?? 1);
const approval = JSON.parse(fs.readFileSync(approvalFile, 'utf8'));
if (approval.packageHash !== packageHash(root) || approval.approvedCommit !== dispatchEnv.GITHUB_SHA ||
    JSON.stringify(approval.approvedArticleIds) !== JSON.stringify(candidateArticleIds(root))) {
  throw new Error('Freigabe muss das ausgecheckte Paket, den Commit und die Artikelauswahl erfassen.');
}
const errors = releaseErrors(root);
if (errors.length) throw new Error(errors.join('\n'));
for (const args of [['run','build'], ['run','verify:release']]) {
  const result = spawnSync('npm', args, { cwd: root, env: { ...process.env, DW_PREVIEW: '0', DW_CANDIDATE: '0', NODE_ENV: 'production' }, stdio: 'inherit' });
  if (result.status !== 0) process.exit(result.status ?? 1);
}
console.log('Public build and draft exclusion verified in isolated fixture. No real approval or deployment.');

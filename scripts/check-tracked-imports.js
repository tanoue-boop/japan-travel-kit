#!/usr/bin/env node
/**
 * check-tracked-imports.js
 *
 * Fails when a file in the git index imports a local module that is NOT in the
 * git index (untracked / not staged). `tsc --noEmit` and `next build` cannot
 * catch this locally because the untracked file exists in the working tree, but
 * the Vercel build only sees committed files.
 *
 * Incident: 8f32437 (2026-12-12) imported lib/a40-esim-snapshot.ts, which was
 * never committed; every production deploy failed until 9b92c7e8 (2026-12-13).
 *
 * Run after `git add`, before `git commit` / `git push`:
 *   npm run check:imports
 *
 * Reads the staged (index) content of each file, so unstaged edits in the
 * working tree do not affect the result.
 */
const { execFileSync } = require('child_process');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
const SRC_EXT = /\.(ts|tsx|js|jsx|mjs|cjs)$/;
const SCAN_DIRS = /^(pages|components|lib|data|scripts|styles|hooks|utils)\//;
const RESOLVE_EXT = ['', '.ts', '.tsx', '.js', '.jsx', '.mjs', '.cjs', '.json', '.d.ts'];

function git(args, opts = {}) {
  return execFileSync('git', args, { cwd: ROOT, maxBuffer: 1 << 30, ...opts });
}

let tracked;
try {
  tracked = git(['ls-files', '-z']).toString('utf8').split('\0').filter(Boolean);
} catch (e) {
  console.log('check-tracked-imports: not a git checkout, skipped');
  process.exit(0);
}
const trackedSet = new Set(tracked);
const targets = tracked.filter((f) => SRC_EXT.test(f) && SCAN_DIRS.test(f) && !f.endsWith('.d.ts'));

// Read staged blobs in one batch.
const input = targets.map((f) => ':' + f).join('\n') + '\n';
let out;
try {
  out = git(['cat-file', '--batch'], { input });
} catch (e) {
  console.log('check-tracked-imports: could not read the git index, skipped (' + e.message.split('\n')[0] + ')');
  process.exit(0);
}
const contents = new Map();
let pos = 0;
for (const f of targets) {
  const nl = out.indexOf(10, pos);
  const header = out.slice(pos, nl).toString('utf8');
  pos = nl + 1;
  const m = header.match(/ (\d+)$/);
  if (!m || header.endsWith('missing')) continue;
  const size = Number(m[1]);
  contents.set(f, out.slice(pos, pos + size).toString('utf8'));
  pos += size + 1;
}

const IMPORT_RE = /(?:\bfrom\s*|\bimport\s*\(\s*|\brequire\s*\(\s*|^\s*import\s+)(['"])([^'"\n]+)\1/gm;

function resolve(fromFile, spec) {
  let base;
  if (spec.startsWith('@/')) base = spec.slice(2);
  else if (spec.startsWith('.')) base = path.posix.normalize(path.posix.join(path.posix.dirname(fromFile), spec));
  else return null; // package import
  for (const ext of RESOLVE_EXT) {
    if (trackedSet.has(base + ext)) return true;
  }
  for (const ext of RESOLVE_EXT.slice(1)) {
    if (trackedSet.has(base + '/index' + ext)) return true;
  }
  return false;
}

const problems = [];
for (const [file, src] of contents) {
  // strip block and line comments to avoid matching commented-out imports
  const code = src.replace(/\/\*[\s\S]*?\*\//g, '').replace(/^\s*\/\/.*$/gm, '');
  IMPORT_RE.lastIndex = 0;
  let m;
  while ((m = IMPORT_RE.exec(code))) {
    const spec = m[2];
    if (resolve(file, spec) === false) problems.push(`${file}: '${spec}'`);
  }
}

if (problems.length) {
  console.error(`check-tracked-imports: ${problems.length} import(s) point to files not in git (Vercel build will fail):`);
  for (const p of problems) console.error('  ' + p);
  console.error('git add the missing file(s), or remove the import, before pushing.');
  process.exit(1);
}
console.log(`check-tracked-imports: OK (${contents.size} tracked files, all local imports are tracked)`);

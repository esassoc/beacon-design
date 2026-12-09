// Build the password-protected Compensatory Mitigation preview: the one page and the files it
// loads, with the private dataset encrypted beside it. Writes to a folder; publishes nothing.
//
//   PREVIEW_PASSWORD=… node scripts/preview-comp-mitigation.mjs <out-dir>
//
// Copy the result to preview/comp-mitigation/ on gh-pages. Needs
// docs/private/comp-mitigation/data.ts, which is git-ignored and never committed here.
import { execFileSync } from 'node:child_process';
import { createCipheriv, pbkdf2Sync, randomBytes } from 'node:crypto';
import { copyFileSync, existsSync, mkdirSync, readFileSync, readdirSync, statSync, writeFileSync } from 'node:fs';
import { dirname, join, posix } from 'node:path';
import { pathToFileURL } from 'node:url';

const out = process.argv[2];
const password = process.env.PREVIEW_PASSWORD;
const DATA = 'docs/private/comp-mitigation/data.ts';
if (!out || !password || !existsSync(DATA)) throw new Error(`Needs an output folder, PREVIEW_PASSWORD and ${DATA}`);
if (existsSync(out) && readdirSync(out).length) throw new Error(`${out} is not empty`);

const BASE = '/beacon-design/preview/comp-mitigation/';
const PAGE = 'prototypes/comp-mitigation/index.html';
const DIST = 'dist';
execFileSync('npx', ['astro', 'build', '--base', BASE], { stdio: ['ignore', 'ignore', 'inherit'], env: { ...process.env, NODE_ENV: 'production', MITIGATION_DATA: 'locked' } });

const isFile = (f) => existsSync(join(DIST, f)) && statSync(join(DIST, f)).isFile();
const seen = new Set();
const todo = [PAGE];
while (todo.length) {
  const f = todo.pop();
  if (seen.has(f) || !isFile(f)) continue;
  seen.add(f);
  mkdirSync(join(out, dirname(f)), { recursive: true });
  copyFileSync(join(DIST, f), join(out, f));
  if (!/\.(html|js|css|svg)$/.test(f)) continue;
  const text = readFileSync(join(DIST, f), 'utf8');
  for (const [, m] of text.matchAll(new RegExp(`${BASE}([^"'\`)\\s?#\\\\]+)`, 'g'))) todo.push(m);
  for (const [, m] of text.matchAll(/["'`(](\.{1,2}\/[^"'`)\s?#]+\.(?:js|css|woff2?|svg|png))/g)) todo.push(posix.normalize(posix.join(posix.dirname(f), m)));
}

// Links to other prototypes go to the live site; search engines stay out.
const html = readFileSync(join(out, PAGE), 'utf8')
  .replaceAll(new RegExp(`${BASE}prototypes/(?!comp-mitigation)`, 'g'), '/beacon-design/prototypes/')
  .replace('<head>', '<head><meta name="robots" content="noindex, nofollow">');
if (!html.includes('data-preview-lock') || !html.includes('noindex')) throw new Error('The page has no lock');
writeFileSync(join(out, PAGE), html);

const { DATASET, HISTORY, INCOMING, LAND_COVERS, PLANS, REVISIONS, YEARS } = await import(pathToFileURL(DATA).href);
const data = { DATASET, HISTORY, INCOMING, LAND_COVERS, PLANS, REVISIONS, YEARS };
const salt = randomBytes(16);
const iv = randomBytes(12);
const cipher = createCipheriv('aes-256-gcm', pbkdf2Sync(password, salt, 600_000, 32, 'sha256'), iv);
const sealed = Buffer.concat([cipher.update(JSON.stringify(data), 'utf8'), cipher.final(), cipher.getAuthTag()]);
writeFileSync(join(out, dirname(PAGE), 'data.enc'), Buffer.concat([salt, iv, sealed]));

// Nothing only the private file says may appear in the clear.
const sample = readFileSync('src/data/comp-mitigation-sample.ts', 'utf8');
const secret = new Set([...readFileSync(DATA, 'utf8').matchAll(/["']([A-Z][^"'\n]{5,70})["']/g)].map((m) => m[1]).filter((s) => !sample.includes(s)));
for (const f of [...seen].filter((f) => /\.(html|js|css)$/.test(f) && /itigation/.test(f))) {
  const text = readFileSync(join(out, f), 'utf8');
  const found = [...secret].filter((s) => text.includes(s));
  if (found.length) throw new Error(`Private data in ${f}: ${found.slice(0, 5).join(', ')}`);
}
console.log(`${seen.size + 1} files in ${out}; ${secret.size} private strings checked, none in the clear`);

// Checks the built site: nothing from other servers, sound links, and small pages.
import { readdirSync, readFileSync, existsSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { gzipSync } from 'node:zlib';

const root = 'dist';
const BUDGET = 25; // KB per page, gzipped, before the font
const files = readdirSync(root, { recursive: true }).filter((f) => f.endsWith('.html'));
let failed = false;
let biggest = 0;
for (const file of files) {
  const html = readFileSync(join(root, file), 'utf8');
  const bad = [];
  const kb = gzipSync(html).length / 1024;
  biggest = Math.max(biggest, kb);
  if (kb > BUDGET) bad.push(`${kb.toFixed(1)} KB, the budget is ${BUDGET}`);
  if ((html.match(/<h1[ >]/g) ?? []).length !== 1) bad.push('needs exactly one h1');
  if (!/<html lang=/.test(html)) bad.push('no language');
  if (!/<meta name="description" content="[^"]{20,}"/.test(html)) bad.push('no useful description');
  for (const m of html.matchAll(/<(?:script|img|iframe|source|video|audio)[^>]+src="(https?:)?\/\/[^"]+"/g)) bad.push(`loads from another server: ${m[0].slice(0, 90)}`);
  for (const m of html.matchAll(/<img(?![^>]*alt=)[^>]*>/g)) bad.push(`image without alt: ${m[0].slice(0, 80)}`);
  if (/document\.cookie/.test(html)) bad.push('touches cookies, so the privacy page is no longer true');
  for (const [, path] of html.matchAll(/(?:href|src)="(\/[^"#?]*)[^"]*"/g)) {
    const target = join(root, decodeURI(path));
    if (!existsSync(target) || (statSync(target).isDirectory() && !existsSync(join(target, 'index.html')))) bad.push(`broken link: ${path}`);
  }
  if (bad.length) { failed = true; console.log(`FAIL ${file}\n       ${bad.join('\n       ')}`); }
}
console.log(`${files.length} pages checked, largest ${biggest.toFixed(1)} KB gzipped`);
if (failed) process.exit(1);

// Usage: npm run post -- draft.md
// draft.md needs front matter with a title. Number, date and file name are filled in here.
import { readdirSync, readFileSync, writeFileSync, existsSync } from 'node:fs';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const src = process.argv[2];
if (!src) { console.error('Usage: npm run post -- draft.md'); process.exit(1); }
const m = readFileSync(src, 'utf8').replace(/\r\n/g, '\n').match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/);
const get = (k) => m?.[1].match(new RegExp(`^${k}:\\s*(.+)$`, 'm'))?.[1].trim().replace(/^(["'])(.*)\1$/, '$2');
const title = get('title');
if (!title) { console.error('The draft needs front matter with a title.'); process.exit(1); }

const dir = new URL('../src/content/posts/', import.meta.url);
const numbers = readdirSync(dir).filter((f) => f.endsWith('.md')).map((f) => Number(readFileSync(new URL(f, dir), 'utf8').match(/^number:\s*(\d+)/m)?.[1] ?? -1));
const number = Math.max(-1, ...numbers) + 1; // the first post is 0;
const slug = get('slug') ?? title.toLowerCase().normalize('NFKD').replace(/[^\w\s-]/g, '').trim().replace(/[\s_-]+/g, '-');
const out = new URL(`${slug}.md`, dir);
if (existsSync(out)) { console.error(`${slug}.md already exists. Edit it, or set a different slug.`); process.exit(1); }

const today = new Date().toLocaleDateString('sv-SE', { timeZone: 'Europe/Berlin' });
const extra = ['idea', 'palette', 'short', 'draft'].filter((k) => get(k)).map((k) => `${k}: ${get(k)}\n`).join('');
writeFileSync(out, `---\nnumber: ${number}\ntitle: ${JSON.stringify(title)}\ndate: ${get('date') ?? today}\n${extra}---\n\n${m[2].trim()}\n`);
console.log(`Wrote src/content/posts/${slug}.md as post ${number}`);
process.exit(spawnSync('node', [fileURLToPath(new URL('./check-posts.mjs', import.meta.url))], { stdio: 'inherit' }).status ?? 1);

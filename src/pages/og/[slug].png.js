// The picture shown when a post is shared, drawn at build time in the post's own colours.
import { readFileSync } from 'node:fs';
import satori from 'satori';
import { Resvg } from '@resvg/resvg-js';
import { tagline } from '../../lib/site.mjs';
import { home as homeColours } from '../../lib/palettes.mjs';
import { getPosts, colours, pad } from '../../lib/posts';

const data = readFileSync('node_modules/@fontsource/manrope/files/manrope-latin-700-normal.woff');
const el = (style, children) => ({ type: 'div', props: { style: { display: 'flex', ...style }, children } });

export async function getStaticPaths() {
  const posts = await getPosts();
  const home = { title: tagline, number: posts[0] ? pad(posts[0].data.number) : '', ...homeColours };
  return [{ params: { slug: 'home' }, props: home }, ...posts.map((p) => ({ params: { slug: p.id }, props: { title: p.data.title, number: pad(p.data.number), ...colours(p) } }))];
}

export async function GET({ props: { title, number, bg, ink } }) {
  const svg = await satori(
    el({ width: '100%', height: '100%', position: 'relative', background: bg, color: ink, fontFamily: 'Manrope' }, [
      el({ position: 'absolute', right: -20, bottom: -130, fontSize: 620, lineHeight: 1, letterSpacing: -40, opacity: 0.08 }, number),
      el({ position: 'absolute', left: 72, top: 64, fontSize: title.length > 32 ? 92 : 116, lineHeight: 1.03, letterSpacing: -4, maxWidth: 1000 }, title),
      el({ position: 'absolute', left: 76, bottom: 60, fontSize: 38 }, 'Efe Amadasun'),
    ]),
    { width: 1200, height: 630, fonts: [{ name: 'Manrope', data, weight: 700 }] },
  );
  return new Response(new Resvg(svg).render().asPng(), { headers: { 'Content-Type': 'image/png' } });
}

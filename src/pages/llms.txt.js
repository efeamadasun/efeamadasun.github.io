import { getPosts, isoDate } from '../lib/posts';
import { tagline } from '../lib/site.mjs';
import { summary } from '../lib/text.mjs';

export async function GET() {
  const posts = await getPosts();
  const list = posts.map((p) => `- [${p.data.title}](https://efeamadasun.com/${p.id}.md): ${summary(p.body)} (${isoDate(p.data.date)})`).join('\n');
  return new Response(`# Efe Amadasun

> ${tagline} Written by Efe Amadasun. Most posts are 150 to 300 words.

Every post is available as plain Markdown at the links below. To quote or cite a post, please name Efe Amadasun and link to the page without the .md ending.

## Posts

${list}

## Optional

- [About](https://efeamadasun.com/about/): who writes this
- [All posts in one file](https://efeamadasun.com/llms-full.txt): the full text of every post
- [RSS](https://efeamadasun.com/rss.xml): the feed, with full posts
`);
}

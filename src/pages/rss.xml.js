import rss from '@astrojs/rss';
import { getPosts } from '../lib/posts';
import { tagline } from '../lib/site.mjs';
import { summary } from '../lib/text.mjs';

export async function GET(context) {
  const posts = await getPosts();
  return rss({
    title: 'Efe Amadasun',
    description: tagline,
    site: context.site,
    customData: '<language>en</language>',
    items: posts.map((p) => ({ title: p.data.title, pubDate: p.data.date, link: `/${p.id}/`, description: summary(p.body), content: p.rendered?.html })),
  });
}

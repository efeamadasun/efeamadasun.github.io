import { getPosts, isoDate } from '../lib/posts';

export async function GET() {
  const posts = await getPosts();
  return new Response(posts.map((p) => `# ${p.data.title}\n\nEfe Amadasun, ${isoDate(p.data.date)}\nhttps://efeamadasun.com/${p.id}/\n\n${p.body.trim()}\n`).join('\n---\n\n'));
}

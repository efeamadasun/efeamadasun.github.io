import { getPosts, isoDate } from '../lib/posts';

export const getStaticPaths = async () => (await getPosts()).map((post) => ({ params: { slug: post.id }, props: { post } }));

export const GET = ({ props: { post } }) =>
  new Response(`# ${post.data.title}\n\nEfe Amadasun, ${isoDate(post.data.date)}\nhttps://efeamadasun.com/${post.id}/\n\n${post.body.trim()}\n`, { headers: { 'Content-Type': 'text/markdown; charset=utf-8' } });

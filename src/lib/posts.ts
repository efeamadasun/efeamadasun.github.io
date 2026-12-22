import { getCollection } from 'astro:content';
import { paletteFor } from './palettes.mjs';

// Drafts only show when SHOW_DRAFTS=1, so an unfinished post can never go live by accident.
const showDrafts = process.env.SHOW_DRAFTS === '1';

export const getPosts = async () =>
  (await getCollection('posts', ({ data }) => showDrafts || !data.draft)).sort((a, b) => b.data.number - a.data.number);

export const colours = (post: { data: { number: number; palette?: number } }) => paletteFor(post.data.number, post.data.palette);
export const pad = (n: number) => String(n).padStart(2, '0');
export const monthName = (d: Date) => d.toLocaleDateString('en', { month: 'long', timeZone: 'UTC' });
export const isoDate = (d: Date) => d.toISOString().slice(0, 10);

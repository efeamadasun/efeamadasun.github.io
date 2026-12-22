// Links that leave the site open in a new tab, with an arrow for the eye and words for a screen reader.
const SITE = 'https://efeamadasun.com';
const NOTE = '<span class="sr"> (opens in a new tab)</span>';
export const externalLinks = (html) =>
  html.replace(/<a ([^>]*?)href="(https?:\/\/[^"]+)"([^>]*)>([\s\S]*?)<\/a>/g, (all, before, url, after, label) =>
    url.startsWith(SITE) ? all : `<a ${before}href="${url}"${after} class="ext" target="_blank" rel="noopener">${label}${NOTE}</a>`);

// The opening paragraph as plain text, for search results, feeds and llms.txt.
export const summary = (body = '') => {
  const first = body.replace(/```[\s\S]*?```/g, '').trim().split(/\n\s*\n/)[0]
    .replace(/\[\^[^\]]+\]/g, '').replace(/\[([^\]]+)\]\([^)]+\)/g, '$1').replace(/<[^>]+>|[*_`~>]/g, '').replace(/\s+/g, ' ').trim();
  return first.length <= 158 ? first : `${first.slice(0, 155).replace(/\s+\S*$/, '')}...`;
};

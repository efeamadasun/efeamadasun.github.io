import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://efeamadasun.com',
  build: { inlineStylesheets: 'always' }, // one request fewer before the first paint
  integrations: [sitemap()],
  markdown: {
    // Two token palettes; the CSS picks one to suit the post's background.
    shikiConfig: { themes: { light: 'github-light-high-contrast', dark: 'github-dark-default' }, defaultColor: false },
  },
});

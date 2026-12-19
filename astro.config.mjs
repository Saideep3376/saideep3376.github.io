// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://saideep3376.github.io',
  integrations: [sitemap()],
  // PREVIEW_BUILD=1 writes flat .html files to ./preview for offline review copies.
  ...(process.env.PREVIEW_BUILD ? { outDir: './preview', build: { format: 'file' } } : {}),
});

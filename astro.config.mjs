// @ts-check
import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://saktiawan.com',
  output: 'static',
  trailingSlash: 'never',
  build: { format: 'file' },
  integrations: [mdx(), // Halaman contoh (berawalan "contoh-") bertanda noindex, jadi tidak masuk sitemap.
    sitemap({ filter: (url) => !/\/contoh-[^/]+$/.test(url) })],
});

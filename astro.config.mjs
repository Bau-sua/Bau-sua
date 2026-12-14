import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://bau-sua.github.io',
  base: '/Bau-sua',
  output: 'static',
  integrations: [sitemap()]
});

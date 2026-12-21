import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://impossible-ports-inc.github.io',
  trailingSlash: 'always',
  integrations: [sitemap()],
});

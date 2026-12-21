import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://akito5928.f5.si',
  base: '/',
  output: 'static',
  trailingSlash: 'always',
  integrations: [
    sitemap({
      filter: (page) =>
        !page.includes('/search/') &&
        !page.endsWith('/search-index.json') &&
        !page.endsWith('/rss.xml') &&
        !page.endsWith('/robots.txt') &&
        !page.includes('/404/') &&
        !page.endsWith('/404.html'),
    }),
  ],
});

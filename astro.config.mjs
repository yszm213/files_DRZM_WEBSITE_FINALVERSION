// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// GitHub Pages (site de projet) : servi sous /files_DRZM_WEBSITE_FINALVERSION/
export default defineConfig({
  site: 'https://yszm213.github.io',
  base: '/files_DRZM_WEBSITE_FINALVERSION',
  trailingSlash: 'ignore',
  build: { inlineStylesheets: 'always' }, // évite le CSS bloquant (gain Lighthouse mobile)
  integrations: [sitemap({ filter: (page) => !page.includes('/404') })],
  // Anciennes URL (profil.html, etc.) : voir src/pages/[ancienne].html.ts
});

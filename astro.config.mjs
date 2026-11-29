// @ts-check
import { defineConfig } from 'astro/config';

// GitHub Pages (site de projet) : servi sous /files_DRZM_WEBSITE_FINALVERSION/
export default defineConfig({
  site: 'https://yszm213.github.io',
  base: '/files_DRZM_WEBSITE_FINALVERSION',
  trailingSlash: 'ignore',
  build: { inlineStylesheets: 'always' }, // évite le CSS bloquant (gain Lighthouse mobile)
});

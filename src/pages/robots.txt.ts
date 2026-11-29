// robots.txt généré depuis `site` + `base`.
// shortcut: les moteurs ne lisent robots.txt qu'à la racine du domaine ; sur un site de projet
// GitHub Pages (sous-dossier), ce fichier n'est donc pas pris en compte. Il le sera tel quel
// le jour où le site aura son propre domaine. En attendant : déclarer le sitemap dans Search Console.
import type { APIRoute } from 'astro';

export const GET: APIRoute = ({ site }) => {
  const sitemap = new URL(`${import.meta.env.BASE_URL.replace(/\/$/, '')}/sitemap-index.xml`, site);
  return new Response(`User-agent: *\nAllow: /\n\nSitemap: ${sitemap.href}\n`, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};

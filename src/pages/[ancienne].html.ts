// Anciennes URL du site statique (liens et favoris existants) -> nouvelles pages.
// Endpoint plutôt que `redirects` d'Astro : on obtient de vrais fichiers profil.html (et non
// profil.html/index.html), servis directement par GitHub Pages. Pas de 301 possible en statique :
// redirection meta refresh + lien canonique vers la nouvelle page.
import type { APIRoute, GetStaticPaths } from 'astro';

const correspondances: Record<string, string> = {
  profil: '/medecin/',
  rendezvous: '/cabinets/',
  faq: '/consultation/',
  glossaire: '/glossaire/',
  imc: '/prevention/',
};

export const getStaticPaths = (() =>
  Object.keys(correspondances).map((ancienne) => ({ params: { ancienne } }))) satisfies GetStaticPaths;

export const GET: APIRoute = ({ params, site }) => {
  const cible = new URL(`${import.meta.env.BASE_URL.replace(/\/$/, '')}${correspondances[params.ancienne!]}`, site).href;
  const html = `<!doctype html><html lang="fr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>Page déplacée</title>
<meta name="robots" content="noindex"><link rel="canonical" href="${cible}"><meta http-equiv="refresh" content="0; url=${cible}">
</head><body><p>Cette page a été déplacée : <a href="${cible}">${cible}</a></p></body></html>`;
  return new Response(html, { headers: { 'Content-Type': 'text/html; charset=utf-8' } });
};
